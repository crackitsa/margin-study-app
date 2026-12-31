/* Real Cambridge papers. The questions belong to Cambridge, so the app opens their official file
   and only marks the answers. Reasons are written for the app. [topic, right letter, reason] */
{
const C='https://www.cambridgeinternational.org/Images/',M='https://www.cambridgeinternational.org/programmes-and-qualifications/cambridge-international-as-and-a-level-';
const read=s=>s.trim().split('\n').map(l=>{const[t,a,...w]=l.split('|');return['e-'+t,'ABCD'.indexOf(a),w.join('|')]});
window.PASTQ=[
{id:'j24',name:'June 2024, Paper 31',url:C+'567343-june-2024-question-paper-31.pdf',q:read(`
util|B|An average is pulled up whenever the next number is above it. The same rule links MU to average utility.
ind|C|The best choice is on the budget line, where it just touches the highest curve that can be reached.
ext|A|People who were not vaccinated also gain, because the disease stops spreading.
obj|B|Revenue is highest where MR is zero, so look for where MR meets the axis.
olig|C|Rivals leave their prices alone and take the customers. This is why oligopoly prices are sticky.
ext|C|Net social benefit means social benefit minus social cost is above zero.
olig|B|Contestable is about how easily firms can enter and leave, not how many there are.
obj|A|MC = MR is the profit-maximising rule, which is exactly what the managers do not want.
grow|C|Two firms at the same stage of the same industry. Lower costs or more profit are possible, not certain.
mono|B|One firm can supply the whole market at the lowest cost, so others cannot get in.
gf|B|A tax on rubbish gives people a reason to dump it illegally. That is an unintended consequence.
gf|A|Supporters of state ownership expect a private firm to drop the routes that lose money.
equ|D|Earning one more dollar costs more than a dollar in lost benefits, so work does not pay.
lab|B|Demand for labour comes from demand for the product. Higher demand raises MRP.
wage|C|The monopsony starts at the lower employment level. The agreed wage makes hiring more people worthwhile, up to where it meets the supply curve.
bank|C|Lending without enough security means losses when borrowers cannot repay.
une|B|Fewer people are out of work in the long run, so less is paid in unemployment benefits.
une|D|Total unemployment rose in France and fell in the UK. The table gives rates, not numbers of people.
mult|A|In the Keynesian model people save a larger share of income as income rises.
phil|A|That year had the highest unemployment and the lowest inflation, the opposite of what these theories expect.
phil|D|Unemployment falls along the first curve, then expectations shift the curve up and it returns to the natural rate.
mac|C|Lower indirect tax cuts prices and supports spending. The other cuts raise demand and prices, or make the recession deeper.
glob|D|If weak industries lose support, there is less protection, which helps globalisation.
pol|A|A limit on licences works at once. New roads take years, and electric cars still cause queues.
bop|B|A depreciation switches spending between home and foreign goods. The others cut total spending.
exch|B|Prices change before quantities do, so the balance dips first and improves later.
aid|C|Multinationals often produce for world markets, so exports are the most likely to rise.
dev|A|Divide GDP by population for each one. This country has the lowest income per head.
char|C|With more capital each extra worker can produce more, so a larger population gives the highest output per head.
char|A|A lower Gini number means a more equal share of income. It says nothing about how rich a country is.`)},
{id:'sp23',name:'Specimen paper, for exams from 2023',url:C+'736726-2023-specimen-paper-3.pdf',q:read(`
ext|A|Social benefit equals social cost, so it is 100. External cost is 100 − 40 = 60, which is more than the external benefit of 20.
eff|A|Allocative efficiency is where price equals marginal cost, so find where AR crosses MC.
ext|B|Add both benefits and subtract both costs. This route gives $36 bn, the highest.
util|D|Total utility does not change with the last apple, so that apple adds nothing.
ind|A|For a Giffen good, the income effect is so strong that less of X is bought than at the start.
grow|D|Two firms at the same stage of the same industry join together.
obj|A|Compare the price above MC = MR with the price above MR = 0. The second is lower.
obj|B|The firm aims for enough profit to keep people happy, not the most possible.
olig|D|Easy entry means high profit would attract rivals, so even one firm keeps prices down.
pc|B|A firm covering AVC but not ATC can carry on for a while but must leave in the long run. The statement says the reverse.
cost|B|Output grew by less than inputs, and all inputs changed, so it is about returns to scale.
olig|C|If little capital is needed, new firms can enter cheaply.
equ|D|Look at both effects. Lower earners receive more, and the reward for extra work gets smaller.
wage|C|Economic rent is the area above supply and below the wage. It is largest where supply is steepest.
wage|D|Some workers now cost more than the revenue they bring in, so the firm lets them go.
eff|C|The welfare lost is the triangle between demand and supply from the quota to the old quantity.
gro|B|Actual growth moves the economy closer to the same curve. The curve itself does not move.
dev|A|GDP describes living standards best when population and prices are steady and income is shared evenly.
dev|B|HDI uses life expectancy, education and income. The others are not in it.
une|A|The table gives rates. France had the highest unemployment rate both times, so the lowest employment rate among those in the labour force.
mac|C|Cyclical unemployment comes from weak demand, so raise spending and cut taxes.
dev|A|It shows inequality first rising and then falling as income grows.
mult|A|k = 1 ÷ (0.3 + 0.3 + 0.2) = 1.25.
phil|B|Growth creates jobs. The other pairs usually pull against each other.
bank|B|Creating money to buy bonds is quantitative easing.
gf|A|Unintended side effects are a main cause. Market failure does not mean that every policy makes things better.
exch|C|Better returns abroad pull money out of the country.
bop|C|Tariffs make imports dearer, so people buy home goods and those jobs are protected.
dev|C|Income rises, families have fewer children and people can save more.
dev|C|Work that is never reported is missing from GDP, and the amount differs a lot between countries.`)}];
/* official files for the written papers */
window.PASTW={econ:[['June 2024, Paper 41',C+'673738-june-2024-question-paper-41.pdf',C+'673736-june-2024-mark-scheme-paper-41.pdf'],['Specimen, Paper 4',C+'736728-2023-specimen-paper-4.pdf',C+'736720-2023-specimen-paper-4-mark-scheme.pdf']],
biz:[['June 2024, Paper 41',C+'726239-june-2024-question-paper-41.pdf',C+'726237-june-2024-mark-scheme-paper-41.pdf'],['June 2024, Paper 31',C+'566850-june-2024-question-paper-31.pdf',C+'566847-june-2024-mark-scheme-paper-31.pdf',C+'566846-june-2024-insert-paper-31.pdf'],['Specimen, Paper 4',C+'736734-2023-specimen-paper-4.pdf',C+'736703-2023-specimen-paper-4-mark-scheme.pdf'],['Specimen, Paper 3',C+'736731-2023-specimen-paper-3.pdf',C+'736701-2023-specimen-paper-3-mark-scheme.pdf',C+'736695-2023-specimen-paper-3-insert.pdf']]};
window.PASTMORE={econ:M+'economics-9708/past-papers/',biz:M+'business-9609/past-papers/'};
}
