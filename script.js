'use strict';
var KEY='tousi-001-inventory-v1';
var items=[],editingId=null;
function $(id){return document.getElementById(id)}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]})}
function money(n){return '₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2})}
function save(){try{localStorage.setItem(KEY,JSON.stringify(items))}catch(e){show('Could not save: storage unavailable.','err')}}
function load(){try{var raw=localStorage.getItem(KEY);items=raw?JSON.parse(raw):[];if(!Array.isArray(items))items=[]}catch(e){items=[]}}
function show(t,cls){var m=$('msg');m.textContent=t;m.className=cls||''}
function status(it){if(it.qty<=0)return['out','Out of stock'];if(it.qty<=it.reorder)return['low','Low stock'];return['','In stock']}
function render(){
 var totalUnits=items.reduce(function(a,i){return a+i.qty},0);
 var totalValue=items.reduce(function(a,i){return a+i.qty*i.price},0);
 var low=items.filter(function(i){return i.qty>0&&i.qty<=i.reorder}).length;
 var out=items.filter(function(i){return i.qty<=0}).length;
 $('stats').innerHTML=[[items.length,'Distinct items'],[totalUnits,'Total units'],[money(totalValue),'Stock value'],[low+' low / '+out+' out','Needs attention']]
  .map(function(s){return '<div class="stat"><b>'+esc(s[0])+'</b><span>'+esc(s[1])+'</span></div>'}).join('');
 var cats=[...new Set(items.map(function(i){return i.cat}))].sort();
 var cur=$('catFilter').value;
 $('catFilter').innerHTML='<option value="">All categories</option>'+cats.map(function(c){return '<option'+(c===cur?' selected':'')+'>'+esc(c)+'</option>'}).join('');
 var q=$('q').value.trim().toLowerCase(),cf=$('catFilter').value,sf=$('stockFilter').value,sort=$('sortBy').value;
 var list=items.filter(function(i){
   if(q&&!(i.name.toLowerCase().includes(q)||i.sku.toLowerCase().includes(q)))return false;
   if(cf&&i.cat!==cf)return false;
   if(sf==='in'&&!(i.qty>i.reorder))return false;
   if(sf==='low'&&!(i.qty>0&&i.qty<=i.reorder))return false;
   if(sf==='out'&&i.qty>0)return false;
   return true;});
 list.sort(function(a,b){if(sort==='qtyAsc')return a.qty-b.qty;if(sort==='qtyDesc')return b.qty-a.qty;if(sort==='valueDesc')return b.qty*b.price-a.qty*a.price;return a.name.localeCompare(b.name)});
 if(!items.length){$('tableWrap').innerHTML='<div class="empty"><h3>No items yet</h3><p>Add your first item using the form, or load the sample stock.</p></div>';return}
 if(!list.length){$('tableWrap').innerHTML='<div class="empty"><h3>No matches</h3><p>Try a different search or filter.</p></div>';return}
 $('tableWrap').innerHTML='<div style="overflow-x:auto"><table><thead><tr><th>Item</th><th>Category</th><th>Qty</th><th>Price</th><th>Value</th><th>Status</th><th>Actions</th></tr></thead><tbody>'+
 list.map(function(i){var st=status(i);return '<tr><td><b>'+esc(i.name)+'</b><br><span class="muted">'+esc(i.sku)+'</span></td><td>'+esc(i.cat)+'</td><td>'+i.qty+'</td><td>'+money(i.price)+'</td><td>'+money(i.qty*i.price)+'</td><td><span class="badge '+st[0]+'">'+st[1]+'</span></td><td>'+
 '<button class="small ghost" data-act="dec" data-id="'+i.id+'">−1</button><button class="small ghost" data-act="inc" data-id="'+i.id+'">+1</button>'+
 '<button class="small" data-act="edit" data-id="'+i.id+'">Edit</button><button class="small danger" data-act="del" data-id="'+i.id+'">Delete</button></td></tr>'}).join('')+'</tbody></table></div>';
}
function resetForm(){editingId=null;$('itemForm').reset();$('fQty').value=0;$('fPrice').value=0;$('fReorder').value=5;$('formTitle').textContent='Add item';$('saveBtn').textContent='Add item';$('cancelBtn').hidden=true}
$('itemForm').addEventListener('submit',function(e){
 e.preventDefault();
 var name=$('fName').value.trim(),sku=$('fSku').value.trim().toUpperCase(),cat=$('fCat').value;
 var qty=Number($('fQty').value),price=Number($('fPrice').value),reorder=Number($('fReorder').value);
 if(!name)return show('Error: item name is required.','err');
 if(!sku)return show('Error: SKU is required.','err');
 if(!Number.isInteger(qty)||qty<0)return show('Error: quantity must be a whole number of 0 or more.','err');
 if(isNaN(price)||price<0)return show('Error: price must be 0 or more.','err');
 if(!Number.isInteger(reorder)||reorder<0)return show('Error: low-stock level must be a whole number of 0 or more.','err');
 var dup=items.some(function(i){return i.sku===sku&&i.id!==editingId});
 if(dup)return show('Error: SKU "'+sku+'" already exists. Use a unique SKU.','err');
 if(editingId){var it=items.find(function(i){return i.id===editingId});Object.assign(it,{name:name,sku:sku,cat:cat,qty:qty,price:price,reorder:reorder});show('Item updated.','ok')}
 else{items.push({id:Date.now()+'-'+Math.random().toString(36).slice(2,7),name:name,sku:sku,cat:cat,qty:qty,price:price,reorder:reorder});show('Item added.','ok')}
 save();resetForm();render();
});
$('cancelBtn').addEventListener('click',function(){resetForm();show('','')});
$('tableWrap').addEventListener('click',function(e){
 var b=e.target.closest('button[data-act]');if(!b)return;
 var it=items.find(function(i){return i.id===b.dataset.id});if(!it)return;
 if(b.dataset.act==='inc')it.qty++;
 if(b.dataset.act==='dec')it.qty=Math.max(0,it.qty-1);
 if(b.dataset.act==='del'){if(!confirm('Delete "'+it.name+'"?'))return;items=items.filter(function(i){return i.id!==it.id});if(editingId===it.id)resetForm()}
 if(b.dataset.act==='edit'){editingId=it.id;$('fName').value=it.name;$('fSku').value=it.sku;$('fCat').value=it.cat;$('fQty').value=it.qty;$('fPrice').value=it.price;$('fReorder').value=it.reorder;$('formTitle').textContent='Edit item';$('saveBtn').textContent='Save changes';$('cancelBtn').hidden=false;show('Editing '+it.name,'ok');return}
 save();render();
});
['q','catFilter','stockFilter','sortBy'].forEach(function(id){$(id).addEventListener('input',render);$(id).addEventListener('change',render)});
$('seedBtn').addEventListener('click',function(){
 items=[{id:'s1',name:'Notebook A5',sku:'NB-001',cat:'Stationery',qty:42,price:60,reorder:10},
 {id:'s2',name:'USB Cable Type-C',sku:'EL-014',cat:'Electronics',qty:4,price:249,reorder:8},
 {id:'s3',name:'Rice 5kg',sku:'GR-101',cat:'Grocery',qty:18,price:340,reorder:5},
 {id:'s4',name:'Cotton T-Shirt',sku:'CL-220',cat:'Clothing',qty:0,price:399,reorder:6},
 {id:'s5',name:'Screwdriver Set',sku:'TL-009',cat:'Tools',qty:11,price:499,reorder:3}];
 save();resetForm();render();show('Sample stock loaded (demo data).','ok');
});
$('clearBtn').addEventListener('click',function(){if(!confirm('Clear all inventory?'))return;items=[];save();resetForm();render();show('Inventory cleared.','ok')});
$('csvBtn').addEventListener('click',function(){
 if(!items.length)return show('Error: nothing to export yet.','err');
 var csv='Name,SKU,Category,Quantity,Unit Price,Value\n'+items.map(function(i){return [i.name,i.sku,i.cat,i.qty,i.price,i.qty*i.price].map(function(v){return '"'+String(v).replace(/"/g,'""')+'"'}).join(',')}).join('\n');
 var a=document.createElement('a');a.href=URL.createObjectURL(new Blob([csv],{type:'text/csv'}));a.download='inventory.csv';a.click();setTimeout(function(){URL.revokeObjectURL(a.href)},500);
});
load();render();
