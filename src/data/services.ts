export type Locale = "fi" | "en";
export type Service = { id: string; price: string; title: Record<Locale,string>; description: Record<Locale,string> };
export const services: Service[] = [
{id:"remote-support",price:"29 €",title:{fi:"Windows-etätuki",en:"Windows remote support"},description:{fi:"Windows-ongelmien selvitys ja opastus asiakkaan kanssa sovitussa istunnossa.",en:"Troubleshooting and guidance for Windows issues in a session agreed with the customer."}},
{id:"pc-optimization",price:"49 €",title:{fi:"PC-optimointi",en:"PC optimization"},description:{fi:"Tietokoneen suorituskyvyn ja käynnistyksen järjestelmällinen tarkistus.",en:"A structured review of computer performance and startup configuration."}},
{id:"backup-plan",price:"49 €",title:{fi:"Varmuuskopiointisuunnitelma",en:"Backup planning"},description:{fi:"Selkeä varmuuskopiointimalli, palautumisen suunnittelu ja tarkistuslista.",en:"A clear backup strategy, recovery planning and practical checklist."}},
{id:"powershell",price:"49 €",title:{fi:"PowerShell-automaatio",en:"PowerShell automation"},description:{fi:"Toistuvien Windows-tehtävien automatisointi dokumentoiduilla skripteillä.",en:"Automating recurring Windows tasks with documented scripts."}},
{id:"linux",price:"79 €",title:{fi:"Linux-asennus",en:"Linux setup"},description:{fi:"Linux-ympäristön asennus ja peruskonfigurointi sovitun laajuuden mukaan.",en:"Linux installation and baseline configuration within an agreed scope."}},
{id:"docker",price:"79 €",title:{fi:"Docker-käyttöönotto",en:"Docker setup"},description:{fi:"Konttiympäristön käyttöönotto ja dokumentoitu peruskonfiguraatio.",en:"Container environment setup with documented baseline configuration."}},
{id:"ai-workflows",price:"99 €",title:{fi:"AI-työnkulut",en:"AI workflows"},description:{fi:"Käytännöllisten tekoälyavusteisten työnkulkujen suunnittelu ja toteutus.",en:"Design and implementation of practical AI-assisted workflows."}},
{id:"web-maintenance",price:"29 €/kk",title:{fi:"Verkkosivujen ylläpito",en:"Website maintenance"},description:{fi:"Sivuston sovitut päivitykset, tekninen seuranta ja ylläpitotehtävät.",en:"Agreed website updates, technical checks and maintenance tasks."}},
{id:"it-support",price:"49 €/kk",title:{fi:"Jatkuva IT-tuki",en:"Ongoing IT support"},description:{fi:"Ennalta sovittu jatkuva IT-tuki ja tehtävien priorisointi.",en:"Ongoing IT support with agreed scope and task prioritization."}}
];
