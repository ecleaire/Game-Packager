// Canvas 2D path for devices where a WebGL context cannot be created.
// All paint and hit-test coordinates use the stage's native resolution.
const surface = (w,h) => {
  const c=document.createElement('canvas');
  c.width=Math.max(1,Math.ceil(w)); c.height=Math.max(1,Math.ceil(h));
  return c;
};
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
const match=(a,i,c)=>!c||((a[i]>>3)===(c[0]>>3)&&(a[i+1]>>3)===(c[1]>>3)&&(a[i+2]>>4)===(c[2]>>4));
export default class CanvasRenderer {
  constructor(canvas,left,right,bottom,top) {
    this.canvas=canvas; this.ctx=canvas.getContext('2d');
    this._allDrawables=[]; this.skins=[]; this.order=[]; this.pending=new Set();
    this.layers=['background','video','pen','sprite']; this.setStageSize(left,right,bottom,top);
  }
  setStageSize(l,r,b,t){
    this.w=this.canvas.width=r-l; this.h=this.canvas.height=t-b;
    this.buffers=[0,1].map(()=>surface(this.w,this.h).getContext('2d',{willReadFrequently:true}));
  }
  resize(){} setCustomFonts(){} setPrivateSkinAccess(){} markSkinAsPrivate(){}
  getNativeSize(){return [this.w,this.h]}
  setLayerGroupOrdering(groups){this.layers=groups}
  createDrawable(group){
    const id=this._allDrawables.length;
    this._allDrawables.push({id,group,pos:[0,0],scale:[100,100],direction:90,visible:true,fx:{},getFastBounds:()=>this.getBounds(id)});
    this.order.push(id); this.order.sort((a,b)=>this.layers.indexOf(this._allDrawables[a].group)-this.layers.indexOf(this._allDrawables[b].group));
    return id;
  }
  destroyDrawable(id){this.order=this.order.filter(k=>k!==id);delete this._allDrawables[id]}
  getDrawableOrder(id){return this.order.indexOf(id)}
  setDrawableOrder(id,n,group,relative=false,min=0){
    const i=this.order.indexOf(id);if(i<0)return -1;
    const start=this.order.findIndex(k=>this._allDrawables[k].group===group);
    if(start<0)return i;
    const end=start+this.order.filter(k=>this._allDrawables[k].group===group).length-1;
    const j=clamp(relative?i+n:n,Math.max(start,min),end);
    this.order.splice(i,1);this.order.splice(j,0,id);return j;
  }
  markDrawableAsNoninteractive(id){this._allDrawables[id].pass=true}
  updateDrawablePosition(id,p){this._allDrawables[id].pos=p.slice()}
  updateDrawableDirectionScale(id,d,s){Object.assign(this._allDrawables[id],{direction:d,scale:s.slice()})}
  updateDrawableVisible(id,v){this._allDrawables[id].visible=v}
  updateDrawableEffect(id,k,v){this._allDrawables[id].fx[k]=v}
  updateDrawableSkinId(id,k){this._allDrawables[id].key=k}
  destroySkin(k){delete this.skins[k]}
  getSkinSize(k){return this.skins[k]?.size||[0,0]}
  getSkinRotationCenter(k){return this.skins[k]?.center||[0,0]}
  getCurrentSkinSize(id){return this.getSkinSize(this._allDrawables[id].key)}
  createBitmapSkin(...args){const k=this.skins.length;this.updateBitmapSkin(k,...args);return k}
  updateBitmapSkin(k,img,res=1,center){
    if(img instanceof ImageData){const c=surface(img.width,img.height);c.getContext('2d').putImageData(img,0,0);img=c}
    const size=[img.width/res,img.height/res];
    this.skins[k]={img,size,center:center||size.map(x=>x/2)};
  }
  createSVGSkin(...args){const k=this.skins.length;this.updateSVGSkin(k,...args);return k}
  updateSVGSkin(k,svg,center){
    const root=new DOMParser().parseFromString(svg,'image/svg+xml').documentElement;
    const view=(root.getAttribute('viewBox')||'').trim().split(/[ ,]+/).map(Number);
    const size=['width','height'].map((a,i)=>parseFloat(root.getAttribute(a))||view[i+2]||1);
    const img=new Image();this.skins[k]={size,img,center:center||size.map(x=>x/2)};
    const done=new Promise(resolve=>{img.onload=img.onerror=resolve});
    this.pending.add(done);done.then(()=>{this.pending.delete(done);this.draw()});
    img.src='data:image/svg+xml;charset=utf-8,'+encodeURIComponent(svg);
  }
  createTextSkin(...args){const k=this.skins.length;this.updateTextSkin(k,...args);return k}
  updateTextSkin(k,type,text,right){
    const c=surface(250,70),g=c.getContext('2d');g.font='15px sans-serif';
    const lines=[''];for(const ch of String(text)){if(g.measureText(lines.at(-1)+ch).width>220||ch==='\n')lines.push('');if(ch!=='\n')lines[lines.length-1]+=ch}
    c.width=Math.max(42,...lines.map(s=>g.measureText(s).width+24));c.height=lines.length*20+28;
    g.fillStyle='white';g.strokeStyle='#aaa';g.beginPath();g.roundRect(1,1,c.width-2,c.height-12,12);g.fill();g.stroke();
    g.fillStyle='#222';g.font='15px sans-serif';lines.forEach((s,i)=>g.fillText(s,12,22+i*20));this.updateBitmapSkin(k,c,1,[0,0]);
  }
  transform(d,skin){
    return new DOMMatrix().translate(this.w/2+d.pos[0],this.h/2-d.pos[1]).rotate(d.direction-90).scale(d.scale[0]/100,d.scale[1]/100).translate(-skin.center[0],-skin.center[1]);
  }
  paint(g,id,solid=false){
    const d=this._allDrawables[id],s=d&&this.skins[d.key];
    if(!s||(!solid&&!d.visible)||!s.img.width)return;
    g.save();g.setTransform(this.transform(d,s));
    if(!solid)g.globalAlpha=clamp(1-(d.fx.ghost||0)/100,0,1);
    if(d.fx.color||d.fx.brightness)g.filter='hue-rotate('+((d.fx.color||0)*1.8)+'deg) brightness('+Math.max(0,1+(d.fx.brightness||0)/100)+')';
    g.drawImage(s.img,0,0,...s.size);g.restore();
  }
  draw(){this.ctx.fillStyle='white';this.ctx.fillRect(0,0,this.w,this.h);for(const id of this.order)this.paint(this.ctx,id)}
  getBounds(id){
    const d=this._allDrawables[id],s=d&&this.skins[d.key];if(!s)return {left:0,right:0,top:0,bottom:0,width:0,height:0};
    const m=this.transform(d,s),[w,h]=s.size,pts=[[0,0],[w,0],[w,h],[0,h]].map(([x,y])=>m.transformPoint({x,y}));
    const xs=pts.map(p=>p.x-this.w/2),ys=pts.map(p=>this.h/2-p.y);
    const left=Math.min(...xs),right=Math.max(...xs),top=Math.max(...ys),bottom=Math.min(...ys);
    return {left,right,top,bottom,width:right-left,height:top-bottom};
  }
  getBoundsForBubble(id){return this.getBounds(id)}
  getFencedPositionOfDrawable(id,p){
    const d=this._allDrawables[id],b=this.getBounds(id),n=Math.min(15,b.width/2,b.height/2);
    return [clamp(p[0],d.pos[0]-b.right-this.w/2+n,d.pos[0]-b.left+this.w/2-n),clamp(p[1],d.pos[1]-b.top-this.h/2+n,d.pos[1]-b.bottom+this.h/2-n)];
  }
  drawableTouching(id,x,y){
    const g=this.buffers[0],u=Math.floor(x*this.w/this.canvas.clientWidth),v=Math.floor(y*this.h/this.canvas.clientHeight);
    g.clearRect(u,v,1,1);this.paint(g,id,true);return g.getImageData(u,v,1,1).data[3]>0;
  }
  pick(x,y,w,h,ids){
    return (ids||this.order).slice().reverse().find(id=>{const d=this._allDrawables[id];return d&&d.visible&&!d.pass&&d.fx.ghost!==100&&this.drawableTouching(id,x,y)})??-1;
  }
  overlap(id,ids,color,mask){
    const b=this.getBounds(id),x=Math.max(0,Math.floor(this.w/2+b.left)),y=Math.max(0,Math.floor(this.h/2-b.top)),w=Math.min(this.w-x,Math.ceil(b.width)+2),h=Math.min(this.h-y,Math.ceil(b.height)+2);
    if(w<=0||h<=0)return false;
    const [a,g]=this.buffers;a.clearRect(x,y,w,h);this.paint(a,id,true);
    if(color){g.fillStyle='white';g.fillRect(x,y,w,h)}else g.clearRect(x,y,w,h);
    for(const k of ids)if(k!==id)this.paint(g,k);
    const u=a.getImageData(x,y,w,h).data,v=g.getImageData(x,y,w,h).data;
    for(let i=0;i<u.length;i+=4)if(u[i+3]&&v[i+3]&&match(u,i,mask)&&match(v,i,color))return true;
    return false;
  }
  isTouchingDrawables(id,ids){return this.overlap(id,ids)}
  isTouchingColor(id,c,m){return this.overlap(id,this.order,c,m)}
  createPenSkin(){return this.createBitmapSkin(surface(this.w,this.h),1)}
  penClear(k){this.skins[k].img.getContext('2d').clearRect(0,0,this.w,this.h)}
  penLine(k,attr,x,y,u,v){
    const g=this.skins[k].img.getContext('2d'),[r,b,c,a]=attr.color4f;
    g.strokeStyle='rgba('+[r*255,b*255,c*255,a].join(',')+')';g.lineCap='round';g.lineWidth=attr.diameter;
    g.beginPath();g.moveTo(this.w/2+x,this.h/2-y);g.lineTo(this.w/2+u+.001,this.h/2-v);g.stroke();
  }
  penPoint(k,a,x,y){this.penLine(k,a,x,y,x,y)}
  penStamp(k,id){this.paint(this.skins[k].img.getContext('2d'),id)}
  requestSnapshot(cb){this.draw();cb(this.canvas.toDataURL())}
}
