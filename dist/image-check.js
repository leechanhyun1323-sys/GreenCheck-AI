export function quality(width,height,light,contrast){
  const flags=[];
  if(Math.min(width,height)<360)flags.push('해상도 낮음');
  if(light<32)flags.push('어두움');
  if(light>234)flags.push('밝은 영역 과다');
  if(contrast<12)flags.push('명암 차이 작음');
  return {quality:flags.length?'limited':'usable',summary:flags.length?flags.join(' · '):'기초 화질 기준 통과'};
}
export async function inspectPhoto(file){
  if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('JPG, PNG 또는 WebP 사진을 선택하세요.');
  if(file.size>10*1024*1024)throw new Error('사진 한 장은 10MB 이하여야 합니다.');
  const url=URL.createObjectURL(file);
  try{
    const img=new Image();img.src=url;
    try{await img.decode();}catch{throw new Error('사진을 읽을 수 없습니다. 다른 사진을 선택하세요.');}
    const width=img.naturalWidth,height=img.naturalHeight;
    const canvas=document.createElement('canvas'),ratio=Math.min(1,720/Math.max(width,height));
    canvas.width=Math.max(1,Math.round(width*ratio));canvas.height=Math.max(1,Math.round(height*ratio));
    const ctx=canvas.getContext('2d',{willReadFrequently:true});ctx.fillStyle='#fff';ctx.fillRect(0,0,canvas.width,canvas.height);ctx.drawImage(img,0,0,canvas.width,canvas.height);
    const pixels=ctx.getImageData(0,0,canvas.width,canvas.height).data;let sum=0,squares=0;
    for(let i=0;i<pixels.length;i+=4){const value=.2126*pixels[i]+.7152*pixels[i+1]+.0722*pixels[i+2];sum+=value;squares+=value*value;}
    const count=pixels.length/4,light=sum/count,contrast=Math.sqrt(Math.max(0,squares/count-light*light));
    return {name:file.name.slice(0,90),width,height,light:Math.round(light),contrast:Math.round(contrast),...quality(width,height,light,contrast),preview:canvas.toDataURL('image/jpeg',.77),observation:'',observationLabel:''};
  }finally{URL.revokeObjectURL(url);}
}

