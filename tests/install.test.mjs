import test from 'node:test';
import assert from 'node:assert/strict';
import {createInstallController,initialView} from '../install.js';

function setup(standalone=false) {
  const win=new EventTarget(),display=new EventTarget(),changes=[];
  display.matches=standalone;win.matchMedia=()=>display;
  const nav={standalone:false};
  return {win,display,nav,changes,controller:createInstallController({win,nav,onChange:value=>changes.push(value)})};
}
function offer(win,{outcome='dismissed',prompt=async()=>{}}={}) {
  const event=new Event('beforeinstallprompt',{cancelable:true});
  event.prompt=prompt;event.userChoice=Promise.resolve({outcome});win.dispatchEvent(event);return event;
}

test('no install prompt opens on load or merely receiving the browser offer',()=>{
  const {win,controller}=setup();let calls=0;
  assert.equal(controller.state().canPrompt,false);
  const event=offer(win,{prompt:async()=>calls++});
  assert.equal(event.defaultPrevented,true);assert.equal(calls,0);assert.equal(controller.state().canPrompt,true);
});
test('a user request consumes the browser offer once and handles dismissal',async()=>{
  const {win,controller}=setup();let calls=0;offer(win,{prompt:async()=>calls++});
  assert.equal(await controller.requestInstall(),'dismissed');assert.equal(calls,1);
  assert.equal(await controller.requestInstall(),'unavailable');assert.equal(controller.state().installed,false);
});
test('accepted prompts do not claim installation until the browser reports it',async()=>{
  const {win,controller}=setup();offer(win,{outcome:'accepted'});
  assert.equal(await controller.requestInstall(),'accepted');assert.equal(controller.state().installed,false);
  win.dispatchEvent(new Event('appinstalled'));assert.equal(controller.state().installed,true);assert.equal(controller.state().canPrompt,false);
});
test('unsupported browsers keep manual installation available without a fake prompt',async()=>{
  const {controller}=setup();assert.equal(await controller.requestInstall(),'unavailable');assert.equal(controller.state().busy,false);
});
test('failed prompt is caught and does not leave controls busy',async()=>{
  const {win,controller}=setup();offer(win,{prompt:async()=>{throw Error('Not allowed');}});
  assert.equal(await controller.requestInstall(),'error');assert.equal(controller.state().busy,false);assert.equal(controller.state().canPrompt,false);
});
test('double taps cannot reuse a prompt while its result is pending',async()=>{
  const {win,controller}=setup();let release,calls=0;
  offer(win,{prompt:()=>{calls++;return new Promise(resolve=>release=resolve);}});
  const first=controller.requestInstall();assert.equal(controller.state().busy,true);
  assert.equal(await controller.requestInstall(),'busy');assert.equal(calls,1);release();await first;assert.equal(controller.state().busy,false);
});
test('standalone and Apple Home Screen modes suppress a redundant install button',()=>{
  const {win,display,nav,controller}=setup();offer(win);display.matches=true;display.dispatchEvent(new Event('change'));
  assert.equal(controller.state().installed,true);assert.equal(controller.state().canPrompt,false);
  display.matches=false;nav.standalone=true;assert.equal(controller.state().installed,true);
});
test('controller cleanup removes browser listeners',()=>{
  const {win,controller,changes}=setup();controller.dispose();offer(win);win.dispatchEvent(new Event('appinstalled'));
  assert.equal(changes.length,0);assert.equal(controller.state().canPrompt,false);
});
test('Home Screen shortcut routes accept only known views',()=>{
  for(const view of ['home','animals','treatments','check','deliveries','data','profile','install'])assert.equal(initialView('?view='+view),view);
  for(const value of ['', '?view=__proto__','?view=constructor','?view=%3Cscript%3E','?view=https://evil.example','?other=check'])assert.equal(initialView(value),'home');
});
