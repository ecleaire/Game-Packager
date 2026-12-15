export default function inspectProject(data) {
  const labels={connectLeft:'左の接続状態',connectRight:'右の接続状態',getJoyStick:'スティック',getAcceleration:'加速度',getGyro:'ジャイロ',getOrientation:'傾き',whenButtonPressedLeft:'左ボタン',whenButtonPressedRight:'右ボタン'};
  const issues=[],rows=[],sides=new Set();
  let total=0,count=0;
  const builtins='nsjoycon pen music makeymakey videoSensing text2speech translate ev3 boost wedo2 microbit gdxfor tw steamworks'.split(' ');
  for(const id of data.extensions||[]){
    if(!builtins.includes(id)) issues.push(id+((data.extensionURLs||{})[id]?' は外部拡張です。取得先と動作を確認してください。':' の互換性は未確認です。'));
  }
  for(const t of data.targets){
    const blocks=t.blocks||{},stats=new Map();
    for(const block of Object.values(blocks)){
      if(!block||!block.opcode||block.shadow)continue;
      total++;
      if(!block.opcode.startsWith('nsjoycon_'))continue;
      const op=block.opcode.slice(9),f=block.fields||{},arg=k=>(f[k]||[])[0];
      count++;
      if(!Object.prototype.hasOwnProperty.call(labels,op))issues.push(t.name+'：未対応 '+block.opcode);
      const side=op.endsWith('Left')?'left':op.endsWith('Right')?'right':arg('LR');
      if(side==='left'||side==='right')sides.add(side==='left'?'左':'右');
      else issues.push(t.name+'：左右の指定を確認してください（'+op+'）');
      if(op==='getOrientation'&&side==='right'&&arg('ORIENTATION')==='alpha')issues.push('右 α は初期設定で KuriKit の加速度 X を返します。入力確認で角度に変更できます。');
      if(op.startsWith('when')&&!block.next)issues.push(t.name+'：ボタンイベントの下に処理がありません。');
      const key=[t.name,labels[op]||op,...Object.values(f).map(a=>a[0])].join('  /  ');
      stats.set(key,(stats.get(key)||0)+1);
    }
    for(const [name,n] of stats)rows.push({name,n});
  }
  return {total,count,rows,sides:Array.from(sides),issues:[...new Set(issues)],sprites:data.targets.length-1,extensions:data.extensions||[]};
}


