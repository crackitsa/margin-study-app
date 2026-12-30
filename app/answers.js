/* Marked sample answers, Ansoff exercise and grade boundaries */
window.SK={K:'Knowledge',P:'Applying the case',A:'Analysis',E:'Evaluation'};
/* sentence: [skill, text, teacher note, gap hint?] */
window.ANS={
econ:{q:'Assess whether an indirect tax is the best way to correct the market failure caused by a negative externality. [20 marks]',
 split:'14 marks for knowledge and analysis, 6 marks for evaluation',keys:'KAE',
 paras:[
 {job:'Define the problem and give one example',s:[
 ['K','A negative externality is a cost that falls on a third party, who is neither the buyer nor the seller.','Definition first, in one line. No warm-up sentence.'],
 ['K','For example, a cement factory pays for fuel and wages, but not for the breathing problems its smoke causes nearby.','One clear example. You will reuse it all the way through.','Give one example of a cost that lands on outsiders'],
 ['K','This is a market failure because resources are allocated inefficiently and too much cement is produced.','You used the words “market failure” and said why. Many students only name it.']]},
 {job:'Explain the diagram in words, then show how the tax works',fig:1,s:[
 ['A','In the diagram, the factory produces where MPC equals MSB, giving output Q1 at price P1.','Never leave a diagram alone. Walk the examiner through it.'],
 ['A','The true cost to society is MSC, which is higher than MPC by the marginal external cost.','You explained the gap between the two lines. That is the key idea.','Which line shows the true cost, and why is it higher?'],
 ['A','The efficient output is Q2, where MSC equals MSB, so every unit between Q2 and Q1 costs society more than it is worth. This is the shaded welfare loss.','“So” is the most valuable word in an essay. It turns a fact into analysis.'],
 ['A','A tax equal to the external cost at Q2 raises the factory’s costs and shifts supply up from MPC to MPC plus tax.','You said how big the tax should be, not just “add a tax”.','What does the tax do to the supply curve?'],
 ['A','Output falls to Q2 because the polluter now pays for the damage. The externality has been internalised.','Cause, effect, then the technical word at the end.']]},
 {job:'Say what could go wrong with the tax',s:[
 ['E','However, this only works well if the government can measure the external cost, and putting a money value on illness is very difficult.','“However, this only works if…” starts evaluation. Learn this phrase.','However, this only works well if…'],
 ['E','If the tax is too low, overproduction continues. If it is too high, output falls below Q2 and there is government failure.','Two sides, both explained. This is developed evaluation, not a quick comment.'],
 ['E','It also depends on price elasticity of demand. If demand for cement is inelastic, output falls only slightly, so a large cut in pollution would need a very high tax.','“It depends on” plus a reason. Elasticity fits into almost any tax question.']]},
 {job:'Compare it with another solution',s:[
 ['A','An alternative is pollution permits. The government sets a limit on total pollution, and firms that can cut it cheaply sell their spare permits to others.','The question says “best”, so you must compare. Leaving this out limits your mark.'],
 ['E','This makes the amount of pollution more certain than a tax does, but the limit can also be set wrongly, and checking every firm is expensive.','A strength and a weakness in one sentence.','Give one strength and one weakness of permits']]},
 {job:'Make a decision and give the reason',s:[
 ['E','Overall, a tax is a strong choice when the damage can be estimated reasonably well, because it keeps the market working and makes the polluter pay.','You took a side and used “because”.'],
 ['E','It is not always the best. Where pollution is an immediate danger to health, a legal limit is safer, and a tax works better alongside it than alone.','You answered the exact question: is it the best? Never end with “there are advantages and disadvantages”.','So is a tax always the best? Decide, and say when']]}],
 recipe:['Define it, with one example','Draw it and explain every line','However, it only works if…','Compare one alternative','Decide, and say what it depends on']},
biz:{q:'Evaluate whether market development is the best growth strategy for Kiln Coffee. [20 marks]',
 case:'Kiln Coffee is an invented business with 40 cafés in one country. Sales growth has dropped from 12% to 3% in two years. It has $6m in cash and gearing of 55%. Opening in a neighbouring country would cost $5m. Its customers, mostly aged 18 to 30, keep asking for a bottled cold coffee.',
 split:'About 3 knowledge, 2 application, 8 analysis and 7 evaluation, worked out from Cambridge’s Paper 4 weightings',keys:'KPAE',
 paras:[
 {job:'Define the strategy and link it to the business',s:[
 ['K','Market development means selling existing products in a new market. It is one of the four strategies in the Ansoff matrix.','Two short sentences and knowledge is done. Move on quickly.'],
 ['P','For Kiln Coffee, this means taking its 40-café format into a neighbouring country.','You used the case straight away. Use the business name, never “the business”.','What would this mean for Kiln?']]},
 {job:'Build the argument for it',s:[
 ['A','This could restart growth. Sales growth at home has dropped from 12% to 3%, which suggests the home market is close to saturation.','You asked what the number means. Copying it alone earns very little.'],
 ['A','Kiln could reuse its recipes, suppliers and training, so fixed costs such as head office would be spread over more cafés and profit margins could rise.','Three links in one chain: reuse, spread costs, higher margins. That is what analysis looks like.','Reusing what it has leads to… which leads to…']]},
 {job:'Build the argument against it',s:[
 ['A','However, the move would use $5m of its $6m cash, so a slow start would leave little to run the cafés at home.','You put two numbers together. That is much stronger than quoting one.'],
 ['A','With gearing already at 55%, borrowing more would raise interest payments, so Kiln could not easily rescue the project.','Finance used inside a strategy answer. Examiners like joined-up thinking.','Why does 55% gearing matter here?'],
 ['E','The plan also assumes that customers abroad want the same thing, and Kiln has no experience there to prove it.','You questioned an assumption. That is evaluation.']]},
 {job:'Compare it with another strategy',s:[
 ['A','Product development is an alternative. Kiln’s customers already trust the brand and are asking for bottled cold coffee, so demand is more certain.','The case gave you this hint on purpose. Look for the clue about the other option.'],
 ['E','It has risks too, because bottling needs new skills and large drinks companies could respond with lower prices.','You criticised your own favourite. That makes the final decision believable.','What could go wrong with the bottled coffee?']]},
 {job:'Decide, give the reason, and say what would change your mind',s:[
 ['E','Overall, market development is not the best strategy for Kiln now, because it puts most of its cash into a market it does not know.','A clear decision with the strongest reason from your essay.'],
 ['E','Product development should come first, since it can be tested in a few cafés before Kiln spends heavily.','You recommended something practical.'],
 ['E','This would change if Kiln entered through franchising, because franchisees would pay most of the set-up cost.','“This would change if” is the easiest way to finish strongly. Use it every time.','This would change if…']]}],
 recipe:['Define it and link it to the case','Why it could work, in a chain','Why it could fail, using the numbers','Compare one other strategy','Decide, then “this would change if…”']}
};
/* June 2026 Cambridge thresholds, staged entry, lowest to highest across variants */
window.GR={econ:{max:90,B:[91,97],A:[105,110],'A*':[117,125],C:[79,85]},biz:{max:100,B:[131,141],A:[143,152],'A*':[153,163],C:[116,127]}};

/* a2: typical A2-only marks for A, B, C. all: sitting all four papers together */
window.RE={econ:{a2:[60,51,46],tot:180,all:{C:[81,83],B:[93,95],A:[106,111],'A*':[119,128]}},biz:{a2:[67,62,55],tot:200,all:{C:[116,120],B:[131,135],A:[143,146],'A*':[153,157]}}};

window.SCENES=[['A bakery chain gives out loyalty cards so regulars visit more often.',0,'Same bread, same customers. It just wants more of their spending.'],['The bakery opens its first shops in another country.',2,'Same bread, new customers.'],['It starts selling frozen dough to its regular customers.',1,'New product, same customers.'],['The bakery buys a chain of gyms.',3,'New product and new customers. This is the riskiest box.']];
window.CELLS=[['Market penetration','Same product, same market. Lowest risk'],['Product development','New product, same market. Medium risk'],['Market development','Same product, new market. Medium risk'],['Diversification','New product, new market. Highest risk']];
