(()=>{const items=[["项目总览", "一日通告，三端各看重点", "拍摄日期和组别是各岗位共同的参照。先看今天排了几场、哪些还没录入结果，再决定去看通告，还是找人核实。", [["overview", "实拍总览"], ["aftertoday", "今日工作"]]], ["拆场与排期", "同景跨集，顺拍排期更省力", "导入文字剧本，先核对场头、人物和特殊需求。试排把同景同气氛的戏放在一起，演员档期、转场和场地许可仍由统筹核实。", [["parse", "核对拆解"], ["plan", "试排草案"], ["schedule", "拍摄计划"], ["calls", "首日通告"]]], ["现场与销场", "进度实时清，不再猜拍没拍", "保留原通告，逐场登记实绩。未拍的镜头可以提出补拍草案，未录结果的场次需要先问现场。两者分开，日报才能说清进度。", [["record", "现场结果"], ["register", "登记未拍"], ["delay", "改期草案"]]], ["外联与生活", "外联后勤对齐，不再各对各的", "外联要核对档期、进撤场条件和许可。生活制片按每天的出勤情况重新算房、餐、车。场地可用，也要等各岗位分别回执。", [["afterexternal", "外联制片"], ["afterliving", "生活制片"], ["reply", "岗位回执"]]], ["改稿与协作", "剧本改动，受影响部门一眼清", "先登记改稿，比较日夜、人物和特殊需求。把受影响的岗位列出来，再决定是否采用。已发出的复核任务和岗位的实际回复分开记录。", [["change", "改稿对照"], ["aftertasks", "改期复核"], ["afterhistory", "版本记录"]]]];
const select=s=>document.querySelector('#guide '+s), dialog=select('dialog'),img=select('.enlarge img');
function tabs(target,entries,show){
 const list=select(target);
 list.replaceChildren(...entries.map(([label],i)=>{
 const b=document.createElement('button');
 b.textContent=label;
 b.onclick=()=>{for(const el of list.children)el.setAttribute('aria-pressed',el===b);show(i)};
 return b;
 }));
 list.firstChild.click();
}
tabs('.modules',items,i=>{
 const [,title,text,pics]=items[i];
 select('h3').textContent=title;
 select('h3+p').textContent=text;
 tabs('.picks',pics.map(([key,label])=>[label]),k=>{
 img.src='screens/'+pics[k][0]+'.png';img.alt=pics[k][1];
 });
});
select('.enlarge').onclick=()=>{
 const large=select('dialog img');large.src=img.src;large.alt=img.alt;
 dialog.showModal();select('dialog div').scrollTo(0,0);
};
select('dialog button').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
})();