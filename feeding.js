/* Original matching puzzle: identify a resident's requested food three times. */
const SanctuaryFeeding=(()=>{
 const TIME_MS=12000;
 const FOODS=[
  ['greens','Leafy greens'],['hay','Hay'],['carrot','Carrots'],['branch','Leafy branch'],
  ['biscuit','Dog biscuit'],['catfood','Cat food'],['meat','Meaty feed'],['fish','Fish'],
  ['aquatic','Aquatic pellets'],['worms','Earthworms'],['seeds','Birdseed'],['birdpellets','Bird pellets'],
  ['berries','Berries'],['moss','Dewy moss'],['moonfruit','Moonfruit'],['waterplants','Water plants'],['nectar','Flower nectar'],['aphids','Aphids'],['mildew','Mildew-covered leaf'],['wildflowers','Edible wildflowers'],['bamboo','Bamboo'],['eucalyptus','Eucalyptus leaves'],['apple','Apples'],['krill','Krill'],['shrimp','Mysis shrimp'],['squidFeed','Squid']
 ].map(([id,label],index)=>({id,label,index}));
 const DIETS={...{"linedSeahorse":["shrimp"],"tigerTailSeahorse":["shrimp"],"pygmySeahorse":["shrimp"],"blueWhale":["krill"],"humpbackWhale":["krill","fish"],"beluga":["fish","squidFeed"],"spermWhale":["squidFeed","fish"],"bottlenoseDolphin":["fish","squidFeed"],"commonDolphin":["fish","squidFeed"],"orca":["fish","squidFeed"],"greatWhiteShark":["fish","squidFeed"],"hammerheadShark":["fish","squidFeed"],"whaleShark":["krill"],"blacktipReefShark":["fish","squidFeed"]},"capybara":["waterplants","greens","hay"],"camel":["hay","branch","greens"],"dromedary":["hay","branch","greens"],"panther":["meat"],"hyena":["meat"],"dodo":["berries","greens","seeds"],"mammoth":["hay","greens","branch"],"sabertooth":["meat"],"armadillo":["worms","meat"],"muntjac":["branch","greens","berries"],"badger":["worms","berries","meat"],"echidna":["worms"],"bat":["berries","worms"],"moose":["branch","greens","waterplants"],"batFruit":["berries","apple","nectar"],"batInsect":["worms"],"goose":["greens","waterplants","birdpellets"],"swan":["waterplants","greens"],"pelican":["fish"],"seagull":["fish","worms","meat"],"shoebill":["fish"],"kiwi":["worms","berries"],"woodpecker":["worms","seeds"],"hummingbird":["nectar"],"blueTit":["seeds","worms"],"greatTit":["seeds","worms"],"longTailedTit":["worms","seeds"],"robin":["worms","berries"],"sparrow":["seeds","worms"],"goldfinch":["seeds","berries"],sheep:["hay","greens"],springerSpaniel:["biscuit","meat"],cockerSpaniel:["biscuit","meat"],bulldog:["biscuit","meat"],poisonDartFrog:["worms"],bullfrog:["worms"],whitesTreeFrog:["worms"],redEyedTreeFrog:["worms"],macaw:["birdpellets","seeds","berries"],africanGrey:["birdpellets","seeds","berries"],amazonParrot:["birdpellets","seeds","berries"],owl:["meat"],pig:["greens","carrot","berries",'apple'],minipig:["greens","carrot","berries",'apple'],cow:["hay","greens"],goat:["hay","branch","greens"],duck:["greens","waterplants","birdpellets"],llama:["hay","greens"],alpaca:["hay","greens"],siamese:["catfood","meat","fish"],persian:["catfood","meat","fish"],scottishFold:["catfood","meat","fish"],devonRex:["catfood","meat","fish"],housecat:["catfood","meat","fish"],emperorPenguin:["fish"],gentooPenguin:["fish"],africanPenguin:["fish"],littlePenguin:["fish"],squirrel:["seeds","berries"],raccoon:["berries","meat","worms"],lemur:["berries","greens","branch",'apple'],flamingo:["worms","aquatic"],peafowl:["seeds","worms","greens"],sloth:["branch","greens"],kangaroo:["hay","greens"],galapagosTortoise:["greens","hay","wildflowers"],aldabraTortoise:["greens","hay","wildflowers"],fennec:["meat","worms","berries"],cheetah:["meat"],seaTurtle:["waterplants","greens"],redPanda:["bamboo","berries"],lynx:["meat"],meerkat:["worms","meat"],ballPython:["meat"],cornSnake:["meat"],boaConstrictor:["meat"],hognose:["meat"],kingSnake:["meat"],leopardGecko:["worms"],crestedGecko:["worms","nectar","berries"],gargoyleGecko:["worms","nectar","berries"],tokayGecko:["worms"],dayGecko:["worms","nectar","berries"],beardedDragon:["greens","worms"],nileCrocodile:["meat","fish"],saltwaterCrocodile:["meat","fish"],saintBernard:['biscuit','meat'],newfoundland:['biscuit','meat'],corgi:['biscuit','meat'],cardiganCorgi:['biscuit','meat'],lapphund:['biscuit','meat'],dalmatian:['biscuit','meat'],pug:['biscuit','meat'],staffy:['biscuit','meat'],collie:['biscuit','meat'],chihuahua:['biscuit','meat'],poodle:['biscuit','meat'],germanShepherd:['biscuit','meat'],goldenRetriever:['biscuit','meat'],labrador:['biscuit','meat'],cavalier:['biscuit','meat'],unicorn:['hay','greens','moonfruit'],pomacorn:['biscuit','meat'],dachshund:['biscuit','meat'],eagle:['meat','fish'],narwhal:['fish'],hedgehog:['worms','meat'],squid:['fish'],chicken:['seeds','birdpellets','greens'],pigeon:['seeds','birdpellets'],
  mouse:['seeds','greens'],rat:['seeds','greens','berries'],gerbil:['seeds','greens'],chinchilla:['hay','greens'],sugarglider:['berries','nectar','worms'],hamster:['seeds','greens'],guineapig:['hay','greens','carrot'],
  polar:['fish','meat'],panda:['bamboo'],koala:['eucalyptus'],forestbear:['berries','fish','meat'],husky:['biscuit','meat'],giraffe:['branch','greens'],rhino:['hay','greens','branch'],hippo:['hay','greens','waterplants'],chimp:['berries','greens','branch','apple'],tortoise:['greens','wildflowers','hay'],ladybug:['aphids'],mildewLadybug:['mildew'],wolf:['meat','fish'],deer:['greens','hay','branch','berries','apple'],fawngi:['moss','berries','moonfruit'],rabbit:['greens','hay','carrot'],butterfly:['nectar'],flutterfox:['nectar','berries','moonfruit'],caterpillar:['greens','branch'],uprightRabbit:['greens','hay','carrot'],bunseal:['fish','waterplants','greens'],dog:['biscuit','meat'],axolotl:['aquatic','worms'],
  bird:['seeds','birdpellets','greens'],budgie:['seeds','birdpellets','greens'],cockatoo:['birdpellets','seeds','greens'],
  tiger:['meat','fish'],leopard:['meat','fish'],lion:['meat','fish'],fox:['meat','berries','fish'],
  elephant:['branch','greens','hay'],asianElephant:['branch','greens','hay'],horse:['hay','carrot','greens','apple'],zebra:['hay','greens'],
  bengal:['catfood','meat','fish'],ragdoll:['catfood','fish','meat'],mainecoon:['catfood','meat','fish'],
  seal:['fish'],axobun:['waterplants','greens','moonfruit'],spongleboop:['moss','moonfruit','berries']
 };
 const food=id=>FOODS.find(f=>f.id===id);
 function shuffle(items,random=Math.random){const list=[...items];for(let i=list.length-1;i>0;i--){const j=Math.min(i,Math.floor(random()*(i+1)));[list[i],list[j]]=[list[j],list[i]]}return list}
 function start(type,random=Math.random){
  const diet=DIETS[type];if(!diet)return null;
  let queue=[],rounds=[];
  for(let i=0;i<3;i++){
   if(!queue.length)queue=shuffle(diet,random);
   if(queue.length>1&&queue[0]===rounds.at(-1)?.target)[queue[0],queue[1]]=[queue[1],queue[0]];
   const target=queue.shift();
   const others=shuffle(FOODS.filter(f=>f.id!==target).map(f=>f.id),random).slice(0,2);
   rounds.push({target,choices:shuffle([target,...others],random)});
  }
  return {rounds,correct:0,status:'playing'};
 }
 function timeout(session){if(!session||session.status!=='playing')return false;session.status='lost';return true}
 function choose(session,id){
  if(!session||session.status!=='playing')return 'ignored';
  const round=session.rounds[session.correct];
  if(!round?.choices.includes(id))return 'ignored';
  if(id!==round.target){session.status='lost';return 'lost'}
  session.correct++;
  if(session.correct===3){session.status='won';return 'won'}
  return 'correct';
 }
 return {TIME_MS,FOODS,DIETS,food,start,choose,timeout};
})();

