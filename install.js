// Browser capability, not user-agent guesses, controls the optional install prompt.
export function createInstallController({win=window,nav=navigator,onChange=()=>{}}={}) {
  const display=win.matchMedia?.('(display-mode: standalone)');
  let deferred=null, busy=false, installedEvent=false;
  const installed=()=>Boolean(installedEvent || display?.matches || nav.standalone);
  const state=()=>({installed:installed(),canPrompt:Boolean(deferred)&&!installed()&&!busy,busy});
  const changed=()=>onChange(state());
  const before=event=>{event.preventDefault();if(!installed())deferred=event;changed();};
  const completed=()=>{installedEvent=true;deferred=null;changed();};
  const modeChanged=()=>{if(installed())deferred=null;changed();};
  win.addEventListener('beforeinstallprompt',before);
  win.addEventListener('appinstalled',completed);
  display?.addEventListener?.('change',modeChanged);
  return {
    state,
    async requestInstall() {
      if(busy)return 'busy';
      if(!deferred || installed())return 'unavailable';
      const prompt=deferred; deferred=null; busy=true; changed();
      try {
        // Called directly by a button click, preserving the browser's user gesture.
        await prompt.prompt();
        const choice=await prompt.userChoice;
        return choice?.outcome==='accepted'?'accepted':'dismissed';
      } catch { return 'error'; }
      finally { busy=false;changed(); }
    },
    dispose() {
      deferred=null;
      win.removeEventListener('beforeinstallprompt',before);
      win.removeEventListener('appinstalled',completed);
      display?.removeEventListener?.('change',modeChanged);
    }
  };
}

export function initialView(search='') {
  const view=new URLSearchParams(search).get('view');
  return ['home','animals','treatments','check','deliveries','data','profile','install'].includes(view)?view:'home';
}
