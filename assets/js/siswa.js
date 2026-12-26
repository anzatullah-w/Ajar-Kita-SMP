// Template daftar siswa (Excel) dan unggah kembali (.xlsx atau .csv).
const normKelas=s=>String(s).toUpperCase().replace(/KELAS/g,'').replace(/[^A-Z0-9]/g,'').replace(/^[789]/,d=>({7:'VII',8:'VIII',9:'IX'})[d]);
const unXml=s=>s.replace(/&#x([0-9a-f]+);/gi,(_,n)=>String.fromCodePoint(parseInt(n,16))).replace(/&#(\d+);/g,(_,n)=>String.fromCodePoint(+n)).replace(/&lt;/g,'<').replace(/&gt;/g,'>').replace(/&quot;/g,'"').replace(/&apos;/g,"'").replace(/&amp;/g,'&');
const teksT=x=>unXml([...x.matchAll(/<t(?:\s[^>]*)?>([\s\S]*?)<\/t>/g)].map(m=>m[1]).join(''));

async function bacaXlsx(buf){
 const b=new Uint8Array(buf),v=new DataView(buf),isi={};
 let e=b.length-22;while(e>=0&&v.getUint32(e,true)!==0x06054b50)e--;
 if(e<0)throw new Error('Bukan file Excel');
 let p=v.getUint32(e+16,true);
 for(let i=v.getUint16(e+10,true);i>0;i--){
  const cara=v.getUint16(p+10,true),len=v.getUint32(p+20,true),n=v.getUint16(p+28,true),loc=v.getUint32(p+42,true);
  const nama=new TextDecoder().decode(b.subarray(p+46,p+46+n));
  const awal=loc+30+v.getUint16(loc+26,true)+v.getUint16(loc+28,true),data=b.subarray(awal,awal+len);
  if(nama==='xl/sharedStrings.xml'||nama==='xl/worksheets/sheet1.xml')
   isi[nama]=await new Response(cara?new Blob([data]).stream().pipeThrough(new DecompressionStream('deflate-raw')):new Blob([data])).text();
  p+=46+n+v.getUint16(p+30,true)+v.getUint16(p+32,true);
 }
 const bersama=[...(isi['xl/sharedStrings.xml']||'').matchAll(/<si>([\s\S]*?)<\/si>/g)].map(m=>teksT(m[1]));
 return [...(isi['xl/worksheets/sheet1.xml']||'').matchAll(/<row\b[^>]*?>([\s\S]*?)<\/row>/g)].map(r=>{
  const baris=[];
  for(const[,attr,dalam='']of r[1].matchAll(/<c\b([^>]*?)(?:\/>|>([\s\S]*?)<\/c>)/g)){
   const kol=[...(attr.match(/r="([A-Z]+)/)?.[1]||'A')].reduce((s,c)=>s*26+c.charCodeAt(0)-64,0)-1;
   const nilai=unXml(dalam.match(/<v>([\s\S]*?)<\/v>/)?.[1]||'');
   baris[kol]=/t="s"/.test(attr)?bersama[+nilai]:/t="inlineStr"/.test(attr)?teksT(dalam):nilai;
  }
  return baris;
 });
}
function bacaCsv(t){
 t=t.replace(/^\uFEFF/,'');
 const pisah=t.split('\n')[0].includes(';')?';':',';
 return t.split(/\r?\n/).map(l=>[...(l+pisah).matchAll(new RegExp(`("(?:[^"]|"")*"|[^${pisah}]*)${pisah}`,'g'))].map(m=>m[1].replace(/^"|"$/g,'').replace(/""/g,'"')));
}
function imporSiswa(rows){
 const h=rows.findIndex(r=>r.some(c=>/nama/i.test(c||''))&&r.some(c=>/kelas/i.test(c||'')));
 if(h<0)throw new Error('Kolom "Nama Siswa" dan "Kelas" tidak ditemukan');
 const iN=rows[h].findIndex(c=>/nama/i.test(c||'')),iK=rows[h].findIndex(c=>/kelas/i.test(c||''));
 const baru=new Set(),asing=new Set();
 for(const r of rows.slice(h+1)){
  const nama=String(r[iN]||'').trim(),kls=String(r[iK]||'').trim()||K().nama;
  if(!nama)continue;
  const cocok=Object.values(D.kelas).filter(k=>normKelas(k.nama)===normKelas(kls));
  if(!cocok.length){asing.add(kls);continue}
  baru.add(normKelas(kls)+'|'+nama);
  for(const k of cocok)if(!k.siswa.includes(nama))k.siswa.push(nama);
 }
 return{jumlah:baru.size,asing:[...asing]};
}
const halSet=HAL.set;
HAL.set=()=>`<section><h2>Daftar siswa dari Excel</h2><p class="m">1. Unduh template. 2. Isi nama siswa dan kelas. 3. Simpan, lalu unggah kembali. Nama kelas harus sudah dibuat di aplikasi.</p><div class="r"><button class="p" data-s="unduh">Download Template Daftar Siswa</button><button data-s="unggah">Upload Daftar Siswa</button></div><input type="file" id="daftar" accept=".xlsx,.csv" hidden></section>`+halSet();

document.addEventListener('click',e=>{
 const a=e.target.closest('button')?.dataset.s;
 if(a==='unggah')document.querySelector('#daftar').click();
 if(a==='unduh'){
  const semua=Object.values(D.kelas),nama=[...new Set(semua.map(k=>k.nama))];
  const rows=nama.flatMap(n=>{const s=[...new Set(semua.filter(k=>k.nama===n).flatMap(k=>k.siswa))];return s.length?s.map(x=>[x,n]):Array.from({length:36},()=>['',n])});
  kirim('Template_Daftar_Siswa.xlsx',buatXlsx([['Daftar Siswa',[['Nama Siswa','Kelas'],...rows]]]));
 }
});
document.addEventListener('change',async e=>{
 const x=e.target;if(x.id!=='daftar')return;
 const f=x.files[0];x.value='';if(!f)return;
 try{
  const{jumlah,asing}=imporSiswa(/\.csv$/i.test(f.name)?bacaCsv(await f.text()):await bacaXlsx(await f.arrayBuffer()));
  save();draw();
  say(`${jumlah} nama siswa dibaca.`+(asing.length?` Kelas belum ada di aplikasi: ${asing.join(', ')}.`:''));
 }catch(err){console.error(err);say('Gagal membaca file: '+err.message)}
});
