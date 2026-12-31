/* More marked sample answers. Same shape as answers.js, plus s (subject) and ch (chapter).
   Never rename an id: saved writing is stored under it. */
{
const SE='14 marks for knowledge and analysis, 6 marks for evaluation',SB='3 marks for knowledge, 2 for application, 8 for analysis and 7 for evaluation';
const RE=['Define it, with one example','Draw it and explain every line','However, it only works if…','Compare one alternative','Decide, and say what it depends on'],RB=['Define it and link it to the case','Why it could work, in a chain','Why it could fail, using the numbers','Compare another option','Decide, then “this would change if…”'];
window.ESSAYS={
econ:{...ANS.econ,s:'econ',ch:8,name:'Taxes and externalities'},
e7:{s:'econ',ch:7,name:'Monopoly',q:'Assess whether consumers always lose when a market is controlled by a monopoly. [20 marks]',paras:[
 {job:'Define monopoly and set up the comparison',s:[
 ['K','A monopoly is a single seller that is protected by barriers to entry, such as patents or very high start-up costs.','A definition plus the reason it survives, all in one line.'],
 ['K','Because it faces the whole market demand curve, it is a price maker, unlike a firm in perfect competition.','You set up the comparison that the whole essay needs.','How is it different from a firm in perfect competition?']]},
 {job:'Explain with the diagram why consumers can lose',fig:'mono',s:[
 ['A','In the diagram, a profit-maximising monopoly produces Q1, where MC equals MR, and charges P1, read from the demand curve above.','Name the rule, then the output, then the price. Always in that order.'],
 ['A','P1 is above marginal cost, so some buyers who value the product at more than it costs to make still go without it. This is allocative inefficiency.','You explained the term instead of only dropping it in.','P1 is above MC. What does that mean for buyers?'],
 ['A','The box between P1 and average cost is supernormal profit. New firms cannot enter and compete it away, so high prices can last.','You linked the box to the barriers from paragraph one. Examiners reward that.'],
 ['A','With no rivals, managers may also let costs drift up, which is X-inefficiency, and those costs are passed on in the price.','A second separate reason, with its own chain.']]},
 {job:'Explain how consumers can gain',s:[
 ['A','However, a very large firm may have economies of scale. If its marginal cost is far below that of many small firms, its price can be lower than the competitive price.','This is the turning point of the essay. The word “if” keeps it honest.','When could a monopoly charge less than small firms would?'],
 ['A','Supernormal profit can also pay for research. A drug company spends billions on a new medicine because a patent lets it earn that money back, so patients get treatments that would not otherwise exist.','A real type of firm and a full chain: profit, research, new product, patients.'],
 ['A','In a natural monopoly such as water pipes, one network has the lowest average cost. Two sets of pipes would waste resources and raise bills.','A strong example because competition would clearly be worse here.']]},
 {job:'Weigh the two sides',s:[
 ['E','These gains are not automatic. A monopoly has the power to keep lower costs as profit, so consumers only benefit if something forces it to share them.','You tested your own argument. That is developed evaluation.','What stops these gains from reaching consumers?'],
 ['E','That pressure can come from a regulator that limits prices, or from the threat of entry if the market is contestable. A monopoly with low sunk costs around it behaves very differently from a protected one.','Contestability shows real A Level depth.']]},
 {job:'Decide and answer the word “always”',s:[
 ['E','Overall, consumers do not always lose. They are most likely to lose when barriers are high, the product is a necessity and there is no regulation.','You answered “always” directly and gave the exact conditions.'],
 ['E','In natural monopolies and industries that depend on research, a regulated monopoly can serve consumers better than many small firms could.','A clear final judgement that depends on the type of market.','In which markets might a monopoly be better?']]}],recipe:RE},
o7:{s:'econ',ch:7,name:'Oligopoly and prices',q:'Assess whether firms in an oligopoly are likely to compete by changing their prices. [20 marks]',paras:[
 {job:'Define oligopoly and its key feature',s:[
 ['K','An oligopoly is a market where a few large firms have most of the sales, such as airlines, supermarkets or mobile networks.','Definition and examples together.'],
 ['K','The key feature is interdependence: each firm must guess how its rivals will react before it changes anything.','This one word drives the entire answer.','What is the key feature that makes oligopoly different?']]},
 {job:'Use the kinked demand diagram to explain stable prices',fig:'kink',s:[
 ['A','In the diagram, price is P. If one firm raises its price, rivals keep theirs, so it loses many customers. Demand above P is elastic and its revenue falls.','You explained the shape of the top half with behaviour, not just the word “elastic”.'],
 ['A','If it cuts its price, rivals copy the cut to protect their sales. It gains few customers, so demand below P is inelastic and revenue falls again.','The mirror image, in the same clear steps.','What happens if the firm cuts its price instead?'],
 ['A','The kink creates a gap in marginal revenue. Costs can move between MC1 and MC2 and the best price is still P, so prices tend to be stable.','Many students draw the gap and never say what it means. You did.']]},
 {job:'Show how they compete or cooperate without prices',s:[
 ['A','Firms therefore compete in other ways, such as branding, loyalty points and better service. These win customers but are harder to copy overnight than a price cut.','You explained why non-price competition makes sense.','Why is a loyalty scheme safer than a price cut?'],
 ['A','They may also collude. By agreeing to keep prices high, they act like one monopoly and raise their joint profit.','A second reason why prices may not compete.']]},
 {job:'Question the theory',s:[
 ['E','However, the kinked demand model does not explain how the price got to P in the first place, and it assumes that rivals always react in the same way.','Criticising the model itself is high-level evaluation.','What does the kinked demand model fail to explain?'],
 ['E','Price wars do happen. An airline with much lower costs than its rivals can afford to cut fares and force them out, so the prediction of stable prices fails when costs differ a lot.','A counter-example with the reason it happens.'],
 ['E','Collusion is also fragile, because each firm gains by secretly undercutting the others, and it is illegal in many countries.','Short, and it uses two separate reasons.']]},
 {job:'Decide, and say what it depends on',s:[
 ['E','Overall, oligopolists are more likely to avoid price competition, because each one expects its rivals to match a cut and leave everyone with less profit.','A decision with the main reason.'],
 ['E','This depends on the market. Where products are nearly identical, costs differ or new firms can enter easily, price competition is much more likely.','You named three things it depends on. One developed well is enough in the exam.','When would price competition be more likely?']]}],recipe:RE},
w8:{s:'econ',ch:8,name:'Minimum wage',q:'Assess whether a national minimum wage will always cause unemployment. [20 marks]',paras:[
 {job:'Define it and say what firms look at',s:[
 ['K','A national minimum wage is a legal lowest rate of pay. It only has an effect if it is set above the wage the market would pay.','The second sentence shows understanding. Most students leave it out.'],
 ['K','Firms hire workers up to the point where the marginal revenue product of labour equals the wage.','This is the rule you need for the diagram.','What rule tells a firm how many workers to hire?']]},
 {job:'Explain with the diagram how jobs can be lost',fig:'wage',s:[
 ['A','In a competitive labour market, the wage is W1 and employment is Q. A minimum wage above W1 raises the cost of each worker.','Start from the equilibrium, then change one thing.'],
 ['A','Workers whose marginal revenue product is now below the wage are no longer worth hiring, so the number of jobs falls to Qd.','You used MRP to explain why, which is the analysis mark.','Why do some workers lose their jobs?'],
 ['A','At the same time, more people want to work at the higher wage, so labour supply extends to Qs. The gap between Qd and Qs is unemployment.','Notice that unemployment is bigger than the number of jobs lost.']]},
 {job:'Explain why it may not happen',s:[
 ['A','The result changes if the employer is a monopsony, such as the only large employer in a town. It holds wages down by hiring fewer people than a competitive market would.','You brought in the case where the theory gives the opposite answer.'],
 ['A','With a minimum wage, hiring one more person no longer means raising everyone’s pay, so the marginal cost of labour is constant up to the supply curve. The firm can then employ more people at a higher wage.','This is the hardest point in the topic. Learn this sentence.','Why might a monopsony hire more after a minimum wage?'],
 ['A','Higher pay can also reduce staff turnover and raise effort. If productivity rises, the MRP curve shifts right and some jobs are saved.','A shift in the curve, with a reason.']]},
 {job:'Judge how large the effect is',s:[
 ['E','The size of any job loss depends on the elasticity of demand for labour. It is small in care homes, where people are hard to replace, and larger in factories where machines can do the work.','Elasticity plus two contrasting jobs. Excellent evaluation.','What does the size of the job loss depend on?'],
 ['E','It also depends on the level. A minimum wage slightly above W1 affects few firms, while a very high one could close small businesses.','“How high is it?” is a question you can ask about any policy.']]},
 {job:'Decide and answer “always”',s:[
 ['E','Overall, a minimum wage does not always cause unemployment. The simple diagram assumes perfect competition, and real employers often have some power over wages.','You explained why the theory and the real world can differ.'],
 ['E','Set at a moderate level and reviewed regularly, it is likely to raise low pay with few job losses. The risk is greatest for young, unskilled workers in industries that can automate.','You finished with who is most at risk. That is a judgement, not a summary.','Who is most at risk of losing work?']]}],recipe:RE},
u9:{s:'econ',ch:9,name:'Spending and unemployment',q:'Assess whether higher government spending is the best way to reduce unemployment. [20 marks]',paras:[
 {job:'Define unemployment and separate the types',s:[
 ['K','Unemployment means people who are willing and able to work, and looking for a job, but cannot find one.','Three conditions. Leaving out “looking” is a common mistake.'],
 ['K','It can be cyclical, caused by weak total demand, or structural, where workers’ skills or location do not match the jobs available.','This split decides your whole answer.','Name two types and their causes']]},
 {job:'Explain how spending works, using the diagram',fig:'keynes',s:[
 ['A','If the government builds roads, that spending becomes income for builders and suppliers. In the diagram, AD shifts up from AD1 to AD2.','A concrete example, then the line on the diagram.'],
 ['A','They spend part of that income in shops, which becomes income for someone else, so national income rises by more than the first amount, from Y1 to Y2. This is the multiplier.','You told the story of the multiplier. Naming it alone is only knowledge.','What happens after the builders are paid?'],
 ['A','Firms need more workers to produce the extra output, so cyclical unemployment falls.','Never stop at “income rises”. The question asks about unemployment.'],
 ['A','For example, if mps, mrt and mpm add up to 0.5, the multiplier is 2, so $10 bn of spending could raise income by $20 bn.','A quick number makes the point very clear.']]},
 {job:'Say what limits it',s:[
 ['E','However, the effect is smaller if people save the money or buy imports, because the multiplier is then lower. In a small open economy, much of the boost leaks abroad.','You questioned the size of the effect.','However, the effect is smaller if…'],
 ['E','If the economy is already near full capacity, extra spending mainly raises prices. Borrowing to pay for it may also raise interest rates and crowd out private investment.','Two limits, each with a reason.']]},
 {job:'Compare it with supply-side policy',s:[
 ['A','Spending on roads will not help a former miner who lacks computer skills. Structural unemployment needs retraining, better education or help with moving.','You matched the policy to the cause. That is what “best” asks for.'],
 ['E','Supply-side policy treats the cause and does not add to inflation, but it can take years and some people never finish the training.','A strength and two weaknesses in one sentence.','Give a strength and a weakness of retraining']]},
 {job:'Decide by type of unemployment',s:[
 ['E','Overall, higher government spending is the best first step in a recession, because the problem is weak demand and it works faster than training.','A decision with a condition and a reason.'],
 ['E','It is not the best answer when jobs exist but skills do not match. Spending on education and training is strong because it raises demand now and improves supply later.','A clever ending: one policy that does both jobs.','When is spending not the best answer?']]}],recipe:RE},
p10:{s:'econ',ch:10,name:'Inflation or jobs',q:'Assess whether a government can reduce inflation without increasing unemployment. [20 marks]',paras:[
 {job:'Define inflation and state the conflict',s:[
 ['K','Inflation is a sustained rise in the general price level. It can come from strong demand or from rising costs.','“Sustained” and “general” are the two words that matter.'],
 ['K','The short-run Phillips curve suggests a trade-off: lower inflation comes with higher unemployment.','You introduced the theory that the question is testing.','Which theory says there is a trade-off?']]},
 {job:'Explain the conflict with the diagram',fig:'phil',s:[
 ['A','If the central bank raises interest rates, borrowing costs more, so spending and investment fall. Total demand falls, and firms produce less and hire fewer people.','A complete chain from interest rate to jobs.'],
 ['A','In the diagram, this is a move along SRPC1 to the right: inflation falls while unemployment rises.','You connected the policy to a movement on the diagram.','How would you show this on the Phillips curve?'],
 ['A','In the long run, however, the curve is vertical at the natural rate. Once people expect lower inflation, they accept smaller pay rises, the short-run curve shifts down and unemployment returns to the natural rate.','Short run and long run in one answer. This is what lifts the level.'],
 ['A','So the cost in jobs may be temporary, while the fall in inflation can last.','One short sentence that uses the analysis.']]},
 {job:'Show a way to avoid the conflict',s:[
 ['A','Supply-side policies such as training and better transport lower firms’ costs and raise capacity. Output can rise while pressure on prices falls, so both problems improve together.','This is the strongest evidence that the answer can be yes.','Which policies could improve both?'],
 ['A','If inflation is caused by dearer energy, a cut in indirect tax lowers prices directly without reducing demand.','You matched the policy to the cause again.']]},
 {job:'Weigh it up',s:[
 ['E','However, supply-side policies take years, and voters want lower prices now. A government that waits for them may let high expectations build up.','Time lag plus its consequence.'],
 ['E','The cost in jobs also depends on trust. If people believe the central bank will reach its target, expectations fall quickly and few jobs are lost. If they do not, the recession must be longer.','Credibility is a point few students make.','Why does trust in the central bank matter?']]},
 {job:'Decide',s:[
 ['E','Overall, in the short run a government will probably face some rise in unemployment if it cuts demand to control inflation.','Clear and careful: “probably” and “some”.'],
 ['E','It can avoid most of this when inflation comes from costs, when expectations are under control, and when interest rates are used together with supply-side policy instead of alone.','You ended with a combination of policies and the conditions for it.','When can a government avoid the trade-off?']]}],recipe:RE},
x11:{s:'econ',ch:11,name:'Depreciation and trade',q:'Assess whether a depreciation of the currency will always reduce a current account deficit. [20 marks]',paras:[
 {job:'Define both terms',s:[
 ['K','A depreciation is a fall in the value of a currency when the exchange rate is floating.','“Floating” matters. A fixed rate has a devaluation.'],
 ['K','A current account deficit means that more money leaves the country for goods, services and income than comes in.','You did not say “imports are more than exports”, which misses income.','What is a current account deficit?']]},
 {job:'Explain how it should work',s:[
 ['A','After a depreciation, exports become cheaper for foreign buyers and imports become dearer at home.','The two price changes. Everything follows from these.'],
 ['A','Foreigners buy more exports, and people at home switch from imports to local goods, so the balance of trade should improve.','You said who does what. That is clearer than “demand changes”.','What do buyers at home and abroad do?'],
 ['A','This only happens if the Marshall-Lerner condition is met: the price elasticities of demand for exports and imports must add up to more than 1.','The key condition. State it exactly.']]},
 {job:'Use the J curve to show the effect of time',fig:'jcurve',s:[
 ['A','The diagram shows the J curve. At first the deficit gets worse, because orders are already signed and the same quantity of imports now costs more.','You explained the dip with a reason.'],
 ['A','After some months, buyers find other suppliers and factories expand their exports. Demand becomes more elastic, and the balance improves.','You explained the rise as well. Both halves need a cause.','Why does the balance improve later?']]},
 {job:'Say what could stop it',s:[
 ['E','However, a country that imports essentials such as oil and medicine cannot easily switch, so its demand stays inelastic and the deficit may remain.','A type of country where it fails, and why.','For which countries might it not work?'],
 ['E','Dearer imports also raise costs and prices at home. If inflation follows, exports lose the price advantage that the depreciation gave them.','You showed that the gain can cancel itself out.'],
 ['E','Exports can only grow if firms have spare capacity. An economy at full employment cannot supply the extra orders.','A supply limit. Most answers only discuss demand.']]},
 {job:'Compare and decide',s:[
 ['A','If the real cause is poor quality or low productivity, supply-side policy treats the problem while a lower currency only hides it.','You compared another policy and looked for the cause.'],
 ['E','Overall, a depreciation will not always reduce the deficit. It is likely to help after a delay when elasticities are high, there is spare capacity and inflation is controlled.','Three conditions, all taken from your own paragraphs.'],
 ['E','For a country that depends on imported fuel, it may make the deficit worse for a long time, so it should be used together with policies that improve what the country can sell.','You ended with a specific case and advice.','When might it make things worse?']]}],recipe:RE},
biz:{...ANS.biz,s:'biz',ch:6,name:'Growth strategy'},
h7:{s:'biz',ch:7,name:'Hotel staff',q:'Advise Harbour Hotels on a human resource strategy to reduce its labour turnover. [20 marks]',
 case:'Harbour Hotels is an invented business with 12 hotels and 900 staff. Labour turnover has risen from 22% to 48% in three years. Most cleaning and kitchen staff are on zero hours contracts. Each new worker costs $1,100 to recruit and train. Guest ratings have dropped from 4.5 to 3.9. Profit last year was $1.2m.',paras:[
 {job:'Define the two approaches and link them to the hotels',s:[
 ['K','Human resource strategy is the long-term plan for how a business uses its people. A hard approach treats staff as a cost to control, while a soft approach treats them as an asset to develop.','Both terms defined, and the contrast is ready to use.'],
 ['P','Harbour uses a hard approach, because most of its cleaning and kitchen staff are on zero hours contracts.','You labelled the business from the evidence in the case.','Which approach does Harbour use now, and how do you know?']]},
 {job:'Explain the cost of the present strategy',s:[
 ['A','With 48% turnover, Harbour replaces about 430 of its 900 workers a year. At $1,100 each, that is about $475,000, or roughly 40% of its profit.','You combined three numbers from the case. This is what top answers do.'],
 ['A','New staff are slower and make more mistakes, so rooms are not ready and service gets worse. That helps to explain the fall in guest ratings from 4.5 to 3.9, which could reduce bookings and revenue.','A long chain: turnover, mistakes, ratings, bookings, revenue.','How could high turnover lead to lower revenue?']]},
 {job:'Recommend a softer strategy and explain why it works',s:[
 ['A','Harbour could move regular staff to part-time contracts with guaranteed hours. A reliable income gives them less reason to leave, so recruitment costs fall and experience stays in the hotels.','One clear action, with the reason it changes behaviour.'],
 ['A','It could also train supervisors and promote from inside. Staff who can see a career are more motivated, and better supervisors would deal with problems before people resign.','A second action that supports the first. A strategy is several actions that fit together.','What else would make people stay?']]},
 {job:'Consider the risks',s:[
 ['A','However, guaranteed hours remove flexibility. Hotels are busy in some seasons and quiet in others, so Harbour could pay for staff it does not need and its profit of $1.2m would come under pressure.','You used the nature of the industry against your own idea.'],
 ['E','This risk can be reduced with annualised hours, where staff work more in the busy months and less in the quiet ones for the same monthly pay.','You solved the problem instead of leaving it there.','How could Harbour keep some flexibility?'],
 ['E','It is also not certain that contracts are the main cause. Low pay or poor managers could matter more, so Harbour should first use exit interviews to ask why people leave.','You challenged the assumption behind the question. Very strong.']]},
 {job:'Decide, prioritise and say what would change your mind',s:[
 ['E','Overall, I would advise a soft strategy that starts with annualised, guaranteed hours for regular staff, because turnover already costs far more than most training plans would.','“Advise” means you must recommend something definite.'],
 ['E','It should be tried in two or three hotels first. If turnover there falls towards the old 22%, the savings would pay for the change in all 12.','A practical first step and a number to judge success by.'],
 ['E','This would change if guest demand became much less predictable, because then the flexibility of zero hours contracts would be worth more.','You finished with the condition. Use this pattern every time.','This would change if…']]}],recipe:RB},
m8:{s:'biz',ch:8,name:'Going global',q:'Evaluate whether Sola should use the same marketing strategy in every country. [20 marks]',
 case:'Sola is an invented skincare brand that sells one sun cream range in its home country, where revenue is $30m. It plans to enter Japan, Brazil and Saudi Arabia. Its marketing budget is $3m. Research shows that buyers in Japan want light textures, buyers in Brazil compare prices closely, and 70% of target buyers in all three countries follow skincare advice on social media.',paras:[
 {job:'Define the two strategies and link them to Sola',s:[
 ['K','A pan-global strategy uses the same marketing mix in every country. Global localisation adapts parts of the mix to local tastes, incomes and laws.','You defined both sides of the choice at the start.'],
 ['P','Sola must choose between one campaign for its sun cream in Japan, Brazil and Saudi Arabia, or a different version for each.','You turned the theory into Sola’s actual decision.','What choice does Sola face?']]},
 {job:'Argue for using one strategy',s:[
 ['A','Sola has only $3m for marketing. One campaign would be made once and used three times, so the cost per country falls and more money is left to buy advertising space.','You used the budget to explain why the point matters for this firm.'],
 ['A','70% of buyers in all three countries follow skincare advice on social media, so the same online content could reach them. One clear brand image also makes customers more likely to recognise and trust it.','You found the evidence in the case that supports this side.','Which fact in the case supports one campaign?']]},
 {job:'Argue against it',s:[
 ['A','However, Japanese buyers want light textures. If Sola sells its present cream there unchanged, first-time buyers may not come back, and the advertising that attracted them is wasted.','A chain that ends in a real cost.'],
 ['A','Buyers in Brazil compare prices closely, which suggests that demand is price elastic. One high price for all countries could lose a large share of sales there.','You turned a fact into a business idea: elasticity.','What does close price comparison tell you about elasticity?'],
 ['E','On the other hand, three separate products would divide a $3m budget and lose economies of scale, so full localisation could also fail.','You criticised the alternative as well. That is balance.']]},
 {job:'Look for a middle way',s:[
 ['A','Sola could keep its name, logo and social media style the same, and change only the texture in Japan and the pack size and price in Brazil.','You showed that the choice is not all or nothing.'],
 ['E','This keeps most of the savings, because the brand and the content are what cost the most to create, while it fixes the two problems that research has already found.','You explained why the compromise is better, not only that it exists.','Why is a mixed approach better value?']]},
 {job:'Decide, and say what it depends on',s:[
 ['E','Overall, Sola should not use exactly the same strategy everywhere. It should share one brand and adapt the product and price only where research shows a clear need.','A precise answer to the question.'],
 ['E','It would be safer to enter one country first. With $3m, three launches at once leave only $1m each, and a mistake would be repeated three times.','Practical advice, backed by a simple calculation.'],
 ['E','This would change if later research showed that tastes were almost the same, because the savings from one mix would then outweigh the benefits of adapting it.','“This would change if” once more. It works in every essay.','This would change if…']]}],recipe:RB},
j9:{s:'biz',ch:9,name:'Just in time',q:'Evaluate whether Brightway should introduce just-in-time production. [20 marks]',
 case:'Brightway is an invented maker of bicycles that sells to 60 shops. It holds an average of $900,000 of inventory, and storing it costs about 20% of its value each year. It has $250,000 in cash. Three suppliers are nearby, but its gears come by sea and take five weeks. Demand rises by 40% in spring. Workers have used the same methods for ten years.',paras:[
 {job:'Define it and link it to the business',s:[
 ['K','Just-in-time production means that materials arrive only when they are needed and goods are made to order, so very little inventory is held. It is part of lean production.','Clear definition, and the wider idea it belongs to.'],
 ['P','For Brightway, this would mean cutting the $900,000 of frames, parts and finished bicycles that it stores.','Application in one short sentence.','What would JIT change at Brightway?']]},
 {job:'Explain the benefits in a chain',s:[
 ['A','Storage costs about 20% of $900,000, which is $180,000 a year. If inventory were halved, Brightway could save around $90,000 a year and lower its unit costs.','You worked out what the percentage means in dollars.'],
 ['A','Halving inventory would also release about $450,000, once, which matters for a firm with only $250,000 in cash. The money could pay for training or new machines.','A second benefit, about cash and not cost. Keep these separate.','How would lower inventory help its cash?'],
 ['A','With little spare stock, faults show up straight away, so workers have a reason to fix the cause. Quality can rise and waste can fall.','You linked JIT to quality, which joins two topics.']]},
 {job:'Explain the risks using the case',s:[
 ['A','However, the gears take five weeks to arrive by sea. If a ship is late, no bicycle can be finished, so shops would order from rivals.','You found the weak link in the case. It is there on purpose.','Which supplier is the problem, and why?'],
 ['A','Demand also rises by 40% in spring. Without a store of finished bicycles, Brightway would need spare capacity or overtime, which adds cost just when it wants to save.','Another clue from the case, turned into analysis.'],
 ['E','Workers have used the same methods for ten years, so resistance is likely. JIT depends on teamwork and trust, and forcing it on them quickly could reduce output.','You judged the human side as well as the numbers.']]},
 {job:'Offer a better version',s:[
 ['A','Brightway could use JIT for the parts from its three nearby suppliers, and keep a safety stock of gears.','A realistic plan that fits the evidence.'],
 ['E','This would save less than full JIT, but it removes the largest risk, because production would not stop when a ship is late.','You weighed what is lost against what is gained.','What is gained and what is lost with this plan?']]},
 {job:'Decide, and say what would change your mind',s:[
 ['E','Overall, Brightway should not introduce full JIT now. Its long gear supply and spring peak make a stop in production too likely and too expensive.','A definite decision, based on the two strongest facts.'],
 ['E','It should start with a partial version and train a small team first, so that the savings help to pay for the next step.','You turned the decision into a plan.'],
 ['E','This would change if it found a reliable gear supplier nearby, because the main reason against full JIT would disappear.','The condition comes straight from your main argument. Very tidy.','This would change if…']]}],recipe:RB},
f10:{s:'biz',ch:10,name:'Paying for growth',q:'Advise Fresco on whether to pay for its new bakery with a loan or by selling shares. [20 marks]',
 case:'Fresco is an invented bakery company owned by two sisters who hold all the shares. The new bakery costs $4m. Capital employed is $10m, of which $3m is long-term loans. Operating profit is $1.5m and interest on present loans is $0.2m. A new loan would cost 9% a year. An investor has offered $4m for 40% of the shares. The project has a forecast net present value of $0.6m.',paras:[
 {job:'Define the two options and use the case',s:[
 ['K','A loan is debt finance that must be repaid with interest. Selling shares is equity finance: there is no interest, but the new owners share the profit and the votes.','Both options defined, with the key difference.'],
 ['P','Fresco needs $4m and the two sisters own all of the shares now, so control matters to them.','You noticed who the owners are.','Why does control matter in this case?']]},
 {job:'Use the numbers to analyse the loan',s:[
 ['A','Gearing is now $3m ÷ $10m, or 30%. After a $4m loan it would be $7m ÷ $14m, or 50%, so lenders would see Fresco as more risky.','Show the calculation in one line. Do not forget that capital employed rises too.','What happens to gearing with the loan?'],
 ['A','Interest would rise by $0.36m to $0.56m. Operating profit of $1.5m covers that about 2.7 times, compared with 7.5 times now, so a fall in sales would hurt much more.','You asked what the interest means for safety. That is analysis.'],
 ['A','However, the sisters would keep all the shares, so every dollar of extra profit after interest would belong to them.','The benefit side of the same option.']]},
 {job:'Analyse selling shares',s:[
 ['A','Selling shares brings in $4m with no fixed payments, so cash is protected while the new bakery is getting started. Gearing would fall to $3m ÷ $14m, about 21%.','A fair calculation for the second option as well.'],
 ['A','The cost is permanent. The investor would receive 40% of all future dividends, including those from the bakeries that Fresco already has.','A point that weak answers miss: it affects the whole business.','What is the long-term cost of selling 40%?'],
 ['E','The sisters would still hold 60%, so they could still win a normal vote, but a large investor can demand higher dividends or faster growth.','You were exact about control instead of saying “they lose control”.']]},
 {job:'Question the forecast',s:[
 ['E','A net present value of $0.6m is positive but small compared with a cost of $4m. If sales are a little lower than forecast, the project may not be worthwhile with either method.','You questioned the project itself. That is top level thinking.','How reliable is the forecast?']]},
 {job:'Decide, and say what would change your mind',s:[
 ['E','Overall, I would advise the loan, because gearing of 50% is high but manageable, interest is covered more than twice, and the sisters keep full ownership of a profitable firm.','Three reasons, all based on your own figures.'],
 ['E','They could reduce the risk by using some retained earnings and borrowing less, or by agreeing a fixed interest rate.','A practical way to make your choice safer.'],
 ['E','This would change if sales were falling or the forecast was weak. Shares would then be safer, because dividends can be cut and interest cannot.','The reason in the last half of the sentence is what earns the marks.','This would change if…']]}],recipe:RB}
};
for(const k in ESSAYS){const e=ESSAYS[k];e.split=e.s==='econ'?SE:SB;e.keys=e.s==='econ'?'KAE':'KPAE'}
/* questions with no sample, to write and get checked: 'subject-chapter': [[question, what a strong answer covers, case?]] */
window.PRACTICE={
'econ-7':[['With the help of a diagram, assess whether perfect competition is always more efficient than monopolistic competition.','productive and allocative efficiency in the long run, excess capacity, normal profit in both, choice and variety, dynamic efficiency, unrealistic assumptions of perfect competition'],['Assess whether indifference curve analysis explains how consumers really behave.','budget line and tangency, substitution and income effects, normal/inferior/Giffen goods, rationality assumption, habit and imperfect information']],
'econ-8':[['Assess whether government intervention always improves the way resources are allocated.','types of market failure, taxes/subsidies/regulation/permits, government failure and its causes, information problems, comparison of cost of failure with and without intervention'],['Assess whether trade unions can raise wages without reducing employment.','union wage above equilibrium, competitive market vs monopsony, elasticity of demand for labour, productivity bargaining, union strength']],
'econ-9':[['Assess whether economic growth is always good for a country.','actual vs potential growth, living standards, jobs, tax revenue, inequality, environment and sustainability, inflation and current account, inclusive growth'],['Assess how effective monetary policy is when an economy is in a deep recession.','interest rate transmission, liquidity preference and liquidity trap, quantitative easing, confidence, comparison with fiscal policy']],
'econ-10':[['Assess whether one policy can achieve all of a government’s macroeconomic aims.','aims and conflicts, Phillips curve, growth vs current account, supply-side policy, policy mix, time lags, one instrument per target'],['Assess whether cutting income tax will always increase government revenue.','Laffer curve, incentives to work, position on the curve, tax avoidance, time, other effects such as multiplier']],
'econ-11':[['Assess whether investment by multinational companies always helps a low-income country to develop.','FDI inflow, jobs, technology, tax, exports; profit repatriation, low-skill jobs, environment, bargaining power; growth vs development; role of government'],['Assess whether GDP per head is a good way to compare living standards between countries.','real GDP per head and PPP, hidden economy, inequality, HDI, MEW, MPI, environment, data quality in low-income countries']],
'biz-6':[['Evaluate whether SWOT analysis is the most useful tool for Nimbus when it chooses its next strategy.','definition of SWOT; links to the low cash and new rival; compare PEST, Porter, Ansoff, decision trees; subjectivity; tool supports but does not decide','Nimbus is an invented maker of smart lamps. It has a strong design team, $1m in cash and falling sales. A large technology firm entered its market last year with prices 20% lower. New energy laws start in 18 months. Nimbus has patents on two designs.']],
'biz-7':[['Advise Kestrel on how to manage the change to a new organisational structure.','matrix or delayered structure; resistance and causes; communication, training, project champions; leadership style; effect on productivity; phased introduction','Kestrel is an invented engineering firm with 400 staff and seven levels of hierarchy. Decisions take an average of six weeks. The new chief executive wants three levels and project teams. A survey found that 65% of staff do not trust the change, and 40 managers could lose their jobs.']],
'biz-8':[['Evaluate whether Orla should enter a foreign market through franchising.','franchising defined; low capital need vs $2m cash; control and quality; local knowledge; comparison with exporting, joint venture or direct investment; brand strength','Orla is an invented chain of 25 juice bars with $2m in cash. It wants to open in India, where it has no experience. Opening one bar itself would cost $150,000. A local company wants to open 30 Orla bars as a franchise and pay 6% of revenue. Orla is known at home for strict quality.']],
'biz-9':[['Evaluate whether Tanner should move its production to another country.','offshoring; unit cost saving and payback of moving cost; quality and lead times; exchange rates; effect on staff and brand; alternatives such as automation','Tanner is an invented shoe maker. Each pair costs $40 to make at home and would cost $28 abroad. It sells 100,000 pairs a year. Moving would cost $3m and 200 workers would lose their jobs. Its adverts say “Made at home since 1960”. Delivery would take six weeks instead of three days.']],
'biz-10':[['Evaluate the financial performance of Pace between year 1 and year 3.','trends in margins, ROCE, liquidity and gearing; expansion as a cause; cash and interest risk; limits of ratios; need for comparison with competitors','Pace is an invented chain of sports shops that opened 20 new shops in year 2. Results for years 1, 2 and 3: gross profit margin 48%, 47%, 47%; operating profit margin 12%, 8%, 9%; ROCE 18%, 9%, 12%; current ratio 1.9, 1.2, 1.1; gearing 25%, 52%, 50%.']]
};
}
