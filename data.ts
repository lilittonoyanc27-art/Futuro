/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { TheorySection, VerbInfo, Question } from './types';

// The exact 23 sections provided in the Armenian request
export const theorySections: TheorySection[] = [
  {
    id: 1,
    title: "1. Երբ ենք օգտագործում Futuro Simple",
    markdownContent: `**Futuro Simple** նշանակում է ապառնի ժամանակ։
Այս ժամանակով ասում ենք, թե ինչ կլինի կամ ինչ կանենք ապագայում։

Հայերենում հաճախ համապատասխանում է ձևերին՝ **կգնամ, կխոսեմ, կուտեմ, կապրեմ, կտեսնեմ, կունենամ, կանեմ**։

### 1. Ապագա գործողություն ասելու համար
*   **Mañana estudiaré español.** — Վաղը ես իսպաներեն կսովորեմ։
*   **El lunes iré al trabajo.** — Երկուշաբթի ես աշխատանքի կգնամ։
*   **Viviremos en España.** — Մենք կապրենք Իսպանիայում։`,
    category: "intro"
  },
  {
    id: 2,
    title: "2. Խոստում տալու համար",
    markdownContent: `Futuro Simple-ը հաճախ օգտագործվում է խոստումներ կամ պարտավորություններ հայտնելու համար։

*   **Te llamaré mañana.** — Ես քեզ վաղը կզանգեմ։
*   **Te ayudaré.** — Ես քեզ կօգնեմ։
*   **No llegaré tarde.** — Ես չեմ ուշանա։`,
    category: "intro"
  },
  {
    id: 3,
    title: "3. Կարծիք կամ ենթադրություն ասելու համար",
    markdownContent: `Իսպաներենում Futuro Simple-ը կարող է նշանակել նաև «երևի», «հավանաբար» ներկա ժամանակի նկատմամբ։

*   **¿Dónde está Carlos?** — Որտե՞ղ է Կառլոսը։
*   **Estará en casa.** — Երևի նա տանն է։

Այստեղ **estará** բառացի նշանակում է «կլինի», բայց իմաստով՝ **հավանաբար տանն է**։`,
    category: "intro"
  },
  {
    id: 4,
    title: "4. Պլանների մասին խոսելու համար",
    markdownContent: `Ապագա երկարաժամկետ պլաններ հայտնելու համար։

*   **El próximo año viajaré a Madrid.** — Հաջորդ տարի ես կճանապարհորդեմ Մադրիդ։
*   **En verano descansaremos en la playa.** — Ամռանը մենք կհանգստանանք ծովափին։`,
    category: "intro"
  },
  {
    id: 5,
    title: "5. Ինչպես է կազմվում Futuro Simple-ը",
    markdownContent: `Ամենակարևոր կանոնը՝

### Բայի ամբողջական ձև (Infinitive) + վերջավորություն

Այսինքն՝ վերցնում ենք բայը ամբողջությամբ՝
*   **hablar** — խոսել
*   **comer** — ուտել
*   **vivir** — ապրել

և ավելացնում ենք ապառնի վերջավորությունները։`,
    category: "conjugation"
  },
  {
    id: 6,
    title: "6. Վերջավորությունները բոլոր բայերի համար նույնն են",
    markdownContent: `Անկախ նրանից՝ բայը վերջանում է **-ar**, **-er**, թե **-ir**, վերջավորությունները նույնն են։

| Դեմք | Վերջավորություն | Օրինակ (hablar) |
| :--- | :--- | :--- |
| **yo** | **-é** | hablar**é** |
| **tú** | **-ás** | hablar**ás** |
| **él / ella / Usted** | **-á** | hablar**á** |
| **nosotros / nosotras** | **-emos** | hablar**emos** |
| **vosotros / vosotras** | **-éis** | hablar**éis** |
| **ellos / ellas / Ustedes** | **-án** | hablar**án** |

Այսինքն՝ պետք չէ առանձին սովորել **-ar**, **-er**, **-ir** վերջավորությունները։`,
    category: "conjugation"
  },
  {
    id: 7,
    title: "7. Օրինակ՝ hablar — խոսել",
    markdownContent: `Բայը թողնում ենք ամբողջությամբ՝ **hablar**։

| Դեմք | Իսպաներեն | Հայերեն |
| :--- | :--- | :--- |
| **yo** | **hablaré** | ես կխոսեմ |
| **tú** | **hablarás** | դու կխոսես |
| **él / ella / Usted** | **hablará** | նա / Դուք կխոսի |
| **nosotros/as** | **hablaremos** | մենք կխոսենք |
| **vosotros/as** | **hablaréis** | դուք կխոսեք |
| **ellos / ellas / Ustedes** | **hablarán** | նրանք / Դուք կխոսեն |

**Օրինակներ՝**
*   **Mañana hablaré con Ana.** — Վաղը ես կխոսեմ Անայի հետ։
*   **Carlos hablará con el profesor.** — Կառլոսը կխոսի ուսուցչի հետ։`,
    category: "examples"
  },
  {
    id: 8,
    title: "8. Օրինակ՝ comer — ուտել",
    markdownContent: `Բայը թողնում ենք ամբողջությամբ՝ **comer**։

| Դեմք | Իսպաներեն | Հայերեն |
| :--- | :--- | :--- |
| **yo** | **comeré** | ես կուտեմ |
| **tú** | **comerás** | դու կուտես |
| **él / ella / Usted** | **comerá** | նա / Դուք կուտի |
| **nosotros/as** | **comeremos** | մենք կուտենք |
| **vosotros/as** | **comeréis** | դուք կուտեք |
| **ellos / ellas / Ustedes** | **comerán** | նրանք / Դուք կուտեն |

**Օրինակներ՝**
*   **Hoy comeré en casa.** — Այսօր ես տանը կուտեմ։
*   **Comeremos paella en España.** — Մենք Իսպանիայում պաելյա կուտենք։`,
    category: "examples"
  },
  {
    id: 9,
    title: "9. Օրինակ՝ vivir — ապրել",
    markdownContent: `Բայը թողնում ենք ամբողջությամբ՝ **vivir**։

| Դեմք | Իսպաներեն | Հայերեն |
| :--- | :--- | :--- |
| **yo** | **viviré** | ես կապրեմ |
| **tú** | **vivirás** | դու կապրես |
| **él / ella / Usted** | **vivirá** | նա / Դուք կապրի |
| **nosotros/as** | **viviremos** | մենք կապրենք |
| **vosotros/as** | **viviréis** | դուք կապրեք |
| **ellos / ellas / Ustedes** | **vivirán** | նրանք / Դուք կապրեն |

**Օրինակներ՝**
*   **Viviré en Madrid.** — Ես կապրեմ Մադրիդում։
*   **Ellos vivirán cerca del centro.** — Նրանք կապրեն կենտրոնի մոտ։`,
    category: "examples"
  },
  {
    id: 10,
    title: "10. Կանոն՝ բոլոր կանոնավոր բայերի համար",
    markdownContent: `Պարզ բանաձև՝ **infinitivo + é / ás / á / emos / éis / án**

*   **trabajar** — աշխատել
    *   **trabajaré** — ես կաշխատեմ
    *   **trabajarás** — դու կաշխատես
    *   **trabajará** — նա կաշխատի
*   **aprender** — սովորել
    *   **aprenderé** — ես կսովորեմ
    *   **aprenderás** — դու կսովորես
    *   **aprenderá** — նա կսովորի
*   **escribir** — գրել
    *   **escribiré** — ես կգրեմ
    *   **escribirás** — դու կգրես
    *   **escribirá** — նա կգրի`,
    category: "conjugation"
  },
  {
    id: 11,
    title: "11. Ամենօրյա օրինակներ (comprar, llamar, estudiar, viajar)",
    markdownContent: `### **comprar** — գնել
*   **Compraré un vestido.** — Ես զգեստ կգնեմ։
*   **Comprarás pan.** — Դու հաց կգնես։
*   **Compraremos flores.** — Մենք ծաղիկներ կգնենք։

### **llamar** — զանգել
*   **Te llamaré mañana.** — Ես քեզ վաղը կզանգեմ։
*   **Mi madre me llamará por la tarde.** — Մայրս ինձ կեսօրից հետո կզանգի։

### **estudiar** — սովորել
*   **Estudiaré español todos los días.** — Ես ամեն օր իսպաներեն կսովորեմ։
*   **Estudiaremos juntos.** — Մենք միասին կսովորենք։

### **viajar** — ճանապարհորդել
*   **Viajaré a España.** — Ես Իսպանիա կճանապարհորդեմ։
*   **Ellos viajarán en verano.** — Նրանք ամռանը կճանապարհորդեն։`,
    category: "examples"
  },
  {
    id: 12,
    title: "12. Futuro Simple-ի ժխտական և հարցական ձևերը",
    markdownContent: `### Ժխտական ձևը
Ժխտական դարձնելու համար բայից առաջ դնում ենք **no**։
*   **No hablaré.** — Ես չեմ խոսի։
*   **No comeremos en casa.** — Մենք տանը չենք ուտի։
*   **No vivirán aquí.** — Նրանք այստեղ չեն ապրի։
*   **No te llamaré hoy.** — Ես քեզ այսօր չեմ զանգի։

### Հարցական ձևը
Հարց կազմելու համար պարզապես փոխում ենք ինտոնացիան կամ գրավոր խոսքում դնում ենք հարցական նշաններ (**¿ ?**)։
*   **¿Hablarás conmigo?** — Դու ինձ հետ կխոսե՞ս։
*   **¿Vendrás mañana?** — Դու վաղը կգա՞ս։
*   **¿Comeremos juntos?** — Մենք միասին կուտե՞նք։
*   **¿Dónde vivirás?** — Որտե՞ղ կապրես։`,
    category: "conjugation"
  },
  {
    id: 13,
    title: "13. Հարցական բառերով օրինակներ",
    markdownContent: `Օգտագործեք հարցական բառերը նախադասության սկզբում՝

*   **¿Qué harás mañana?** — Ի՞նչ կանես վաղը։
*   **¿Dónde vivirás?** — Որտե՞ղ կապրես։
*   **¿Cuándo vendrás?** — Ե՞րբ կգաս։
*   **¿Con quién hablarás?** — Ո՞ւմ հետ կխոսես։
*   **¿A qué hora saldrás?** — Ժամը քանիսի՞ն դուրս կգաս։`,
    category: "examples"
  },
  {
    id: 14,
    title: "14. Անկանոն բայեր Futuro Simple-ում",
    markdownContent: `Futuro Simple-ում որոշ բայեր ունեն անկանոն արմատ, բայց **վերջավորությունները նույնն են**։
Այսինքն՝ փոխվում է միայն բայի հիմքը, իսկ վերջավորությունները մնում են՝
**-é, -ás, -á, -emos, -éis, -án**.

### 1. **tener → tendr-** (ունենալ)
*   **tendré** (yo), **tendrás** (tú), **tendrá** (él), **tendremos** (nos), **tendréis** (vos), **tendrán** (ellos)
*   *Mañana tendré tiempo.* - Վաղը ես ժամանակ կունենամ։

### 2. **venir → vendr-** (գալ)
*   **vendré**, **vendrás**, **vendrá**, **vendremos**, **vendréis**, **vendrán**
*   *Vendré mañana.* - Ես վաղը կգամ։

### 3. **salir → saldr-** (դուրս գալ)
*   **saldré**, **saldrás**, **saldrá**, **saldremos**, **saldréis**, **saldrán**
*   *Saldré de casa a las ocho.* - Ես տնից դուրս կգամ ժամը ութին։`,
    category: "irregular"
  },
  {
    id: 15,
    title: "15. Անկանոն բայեր (poner, poder, saber)",
    markdownContent: `### 4. **poner → pondr-** (դնել)
*   **pondré**, **pondrás**, **pondrá**, **pondremos**, **pondréis**, **pondrán**
*   *Pondré el libro en la mesa.* - Ես գիրքը կդնեմ սեղանի վրա։

### 5. **poder → podr-** (կարողանալ)
*   **podré**, **podrás**, **podrá**, **podremos**, **podréis**, **podrán**
*   *No podré venir hoy.* - Ես այսօր չեմ կարողանա գալ։

### 6. **saber → sabr-** (իմանալ)
*   **sabré**, **sabrás**, **sabρά**, **sabremos**, **sabréis**, **sabrán**
*   *Mañana sabré la respuesta.* - Վաղը ես պատասխանը կիմանամ։`,
    category: "irregular"
  },
  {
    id: 16,
    title: "16. Անկանոն բայեր (hacer, decir, querer, haber)",
    markdownContent: `### 7. **hacer → har-** (անել / պատրաստել)
*   **haré**, **harás**, **hará**, **haremos**, **haréis**, **harán**
*   *Haré la tarea hoy.* - Ես առաջադրանքը այսօր կանեմ։

### 8. **decir → dir-** (ասել)
*   **diré**, **dirás**, **dirá**, **diremos**, **diréis**, **dirán**
*   *Te diré la verdad.* - Ես քեզ ճշմարտությունը կասեմ։

### 9. **querer → querr-** (ուզել / սիրել)
*   **querré**, **querrás**, **querrá**, **querremos**, **querréis**, **querrán**
*   *Querré hablar contigo.* - Ես կուզեմ խոսել քեզ հետ։

### 10. **haber → habr-** (լինել-կա / անձնական օժանդակ)
*   Ամենաշատ օգտագործվող ձևը՝ **habrá** (նշանակում է՝ **կլինի / կլինեն**)։
*   *Mañana habrá una reunión.* - Վաղը ժողով կլինի։
*   *Habrá mucha gente.* - Շատ մարդ կլինի։`,
    category: "irregular"
  },
  {
    id: 17,
    title: "17. Կարճ աղյուսակ՝ անկանոն արմատներ",
    markdownContent: `Ահա արագ ամփոփիչ աղյուսակը.

| Անորոշ Դերբայ | Նոր արմատ Futuro-ում | yo Դեմքի Օրինակ | Հայերեն |
| :--- | :--- | :--- | :--- |
| **tener** | **tendr-** | **tendré** | ես կունենամ |
| **venir** | **vendr-** | **vendré** | ես կգամ |
| **salir** | **saldr-** | **saldré** | ես դուրս կգամ |
| **poner** | **pondr-** | **pondré** | ես կդնեմ |
| **poder** | **podr-** | **podré** | ես կկարողանամ |
| **saber** | **sabr-** | **sabré** | ես կիմանամ |
| **hacer** | **har-** | **haré** | ես կանեմ |
| **decir** | **dir-** | **diré** | ես կասեմ |
| **querer** | **querr-** | **querré** | ես կուզեմ |
| **haber** | **habr-** | **habré** | ես կունենամ |`,
    category: "irregular"
  },
  {
    id: 18,
    title: "18. Futuro Simple և “ir a + infinitivo” տարբերությունը",
    markdownContent: `Իսպաներենում ապագայի համար կա նաև շատ տարածված խոսակցական ձև՝

### **ir a + infinitivo**
Այն նշանակում է՝ «պատրաստվում եմ անել»։
*   **Voy a estudiar español.** — Ես պատրաստվում եմ իսպաներեն սովորել։
*   **Voy a comprar un vestido.** — Ես պատրաստվում եմ զգեստ գնել։
*   **Vamos a vivir en España.** — Մենք պատրաստվում ենք ապրել Իսպանիայում։

### Տարբերությունը՝
*   **Futuro Simple**: Ավելի շատ գրավոր, պաշտոնական կամ ընդհանուր ապագա է։
    *   *Estudiaré español.* (Ես իսպաներեն կսովորեմ։)
*   **Ir a + infinitivo**: Ավելի խոսակցական է, օգտագործվում է ամենօրյա պլանավորված անմիջական ապագայի համար։
    *   *Voy a estudiar español.* (Ես պատրաստվում եմ իսպաներեն սովորել։)`,
    category: "comparison"
  },
  {
    id: 19,
    title: "19. Համեմատական օրինակներ",
    markdownContent: `| Հայերեն | Futuro Simple | Ir a + infinitivo |
| :--- | :--- | :--- |
| **Ես կսովորեմ** | Estudiaré | Voy a estudiar |
| **Ես կգնեմ** | Compraré | Voy a comprar |
| **Ես կգնամ** | Iré | Voy a ir |
| **Մենք կխոսենք** | Hablaremos | Vamos a hablar |
| **Նա կգա** | Vendrá | Va a venir |
| **Նրանք կապրեն** | Vivirán | Van a vivir |`,
    category: "comparison"
  },
  {
    id: 20,
    title: "20. Futuro Perfecto — ապառնի ավարտված ժամանակ",
    markdownContent: `Futuro Simple-ից բացի կա նաև **Futuro Perfecto**։
Այն նշանակում է՝ **արդեն արած կլինեմ / արդեն ավարտած կլինեմ** ապագայում ինչ-որ կոնկրետ պահի դրությամբ։

### Կազմությունը՝
**haber (in Futuro Simple) + participio (հարակատար դերբայ)**

#### haber-ի ապառնի խոնարհումը՝
*   **habré** (yo)
*   **habrás** (tú)
*   **habrá** (él / ella / Usted)
*   **habremos** (nosotros)
*   **habréis** (vosotros)
*   **habrán** (ellos / ellas / Ustedes)

#### Participio-ի օրինակներ՝
*   **hablar** → **hablado**
*   **comer** → **comido**
*   **vivir** → **vivido**
*   **hacer** → **hecho** (անկանոն)
*   **decir** → **dicho** (անկանոն)
*   **ver** → **visto** (անկանոն)
*   **escribir** → **escrito** (անկանոն)

### Օրինակներ
*   **Para mañana habré terminado el trabajo.** — Մինչև վաղը ես արդեն ավարտած կլինեմ աշխատանքը։
*   **A las ocho ya habremos llegado.** — Ժամը ութին մենք արդեն հասած կլինենք։
*   **Para el lunes habré escrito el texto.** — Մինչև երկուշաբթի ես արդեն գրած կլինեմ տեքստը։`,
    category: "perfecto"
  },
  {
    id: 21,
    title: "21. Futuro Simple vs Futuro Perfecto",
    markdownContent: `| Ժամանակ | Հայերեն իմաստ | Օրինակ |
| :--- | :--- | :--- |
| **Futuro Simple** | կանեմ | **Haré la tarea.** (Ես առաջադրանքը կանեմ) |
| **Futuro Perfecto** | արած կլինեմ | **Habré hecho la tarea.** (Ես առաջադրանքն արած կլինեմ) |

### Օրինակների համեմատություն՝
1.  **Առաջադրանք**
    *   *Haré la tarea mañana.* - Ես վաղը կանեմ առաջադրանքը։
    *   *Para mañana habré hecho la tarea.* - Մինչև վաղը ես արդեն արած կլինեմ առաջադրանքը։
2.  **Ժամանում**
    *   *Llegaremos a las ocho.* - Մենք կհասնենք ժամը ութին։
    *   *A las ocho ya habremos llegado.* - Ժամը ութին մենք արդեն հասած կլինենք։`,
    category: "perfecto"
  },
  {
    id: 22,
    title: "22. Ժամանակի բառեր (Time Expressions)",
    markdownContent: `Այս բառերը հաճախ օգտագործվում են ապառնի ժամանակի հետ՝

| Իսպաներեն | Հայերեն |
| :--- | :--- |
| **mañana** | վաղը |
| **pasado mañana** | մյուս օրը / վաղը չէ մյուս օրը |
| **la próxima semana** | հաջորդ շաբաթ |
| **el próximo mes** | հաջորդ ամիս |
| **el próximo año** | հաջորդ տարի |
| **en verano** | ամռանը |
| **en invierno** | ձմռանը |
| **pronto** | շուտով |
| **más tarde** | ավելի ուշ |
| **luego** | հետո |
| **algún día** | մի օր |
| **dentro de una semana** | մեկ շաբաթից |
| **dentro de un mes** | մեկ ամսից |

**Օրինակներ՝**
*   **Mañana estudiaré.** — Վաղը ես կսովորեմ։
*   **La próxima semana viajaremos.** — Հաջորդ շաբաթ մենք կճանապարհորդենք։
*   **Dentro de un mes viviré en otra ciudad.** — Մեկ ամսից ես կապրեմ ուրիշ քաղաքում։`,
    category: "summary"
  },
  {
    id: 23,
    title: "23. Տեքստ, Երկխոսություն և Ամփոփում",
    markdownContent: `### Փոքր տեքստ Futuro Simple-ով
> **Mañana será un día muy ocupado. Me levantaré a las siete, desayunaré en casa y después iré al trabajo. Por la tarde estudiaré español og escribiré frases nuevas. Por la noche llamaré a mi amiga y descansaré.**
> *(Թարգմանություն)*՝ Վաղը շատ զբաղված օր կլինի։ Ես կարթնանամ ժամը յոթին, տանը կնախաճաշեմ և հետո կգնամ աշխատանքի։ Կեսօրից հետո ես իսպաներեն կսովորեմ և նոր նախադասություններ կգրեմ։ Երեկոյան կզանգեմ ընկերուհուս և կհանգստանամ։

### Փոքր երկխոսություն
*   **Lucía:** ¿Qué harás mañana? (Ի՞նչ կանես վաղը։)
*   **Carlos:** Mañana estudiaré español y después iré al centro. (Վաղը ես իսպաներեն կսովորեմ և հետո կգնամ կենտրոն։)
*   **Lucía:** ¿Comerás en casa? (Տանը կուտե՞ս։)
*   **Carlos:** No, comeré en una cafetería. (Ոչ, ես կուտեմ սրճարանում։)
*   **Lucía:** ¿Me llamarás por la tarde? (Կեսօրից հետո ինձ կզանգե՞ս։)
*   **Carlos:** Sí, te llamaré a las cinco. (Այո, ես քեզ կզանգեմ ժամը հինգին։)

### Ամենակարճ ամփոփումը
1.  **Futuro Simple** = ապագայում ինչ-որ բան կլինի կամ կանեմ (հայերենում՝ **կ + բայ**)։
2.  Բոլոր կանոնավոր բայերի վերջավորությունները նույնն են՝ **-é, -ás, -á, -emos, -éis, -án**։
3.  Կանոնավոր բայերի դեպքում վերջավորություններն ավելացվում են **ամբողջական անորոշ դերբային** (infinitivo)՝ *hablaré, comeré, viviré*։
4.  Անկանոն բայերի դեպքում փոխվում է միայն արմատը, իսկ վերջավորությունները նույնն են՝ *tener → tendré, hacer → haré, decir → diré*։
5.  Առօրյա խոսքում շատ հաճախ օգտագործվում է նաև՝ **ir a + infinitivo** (Voy a estudiar - պատրաստվում եմ սովորել)։`,
    category: "summary"
  }
];

export const regularVerbs: VerbInfo[] = [
  {
    infinitive: "hablar",
    translation: "խոսել",
    regular: true,
    conjugations: [
      { pronoun: "yo", spanish: "hablaré", armenian: "ես կխոսեմ" },
      { pronoun: "tú", spanish: "hablarás", armenian: "դու կխոսես" },
      { pronoun: "él/ella/Usted", spanish: "hablará", armenian: "նա/Դուք կխոսի" },
      { pronoun: "nosotros/as", spanish: "hablaremos", armenian: "մենք կխոսենք" },
      { pronoun: "vosotros/as", spanish: "hablaréis", armenian: "դուք կխոսեք" },
      { pronoun: "ellos/ellas/Ustedes", spanish: "hablarán", armenian: "նրանք/Դուք կխոսեն" }
    ]
  },
  {
    infinitive: "comer",
    translation: "ուտել",
    regular: true,
    conjugations: [
      { pronoun: "yo", spanish: "comeré", armenian: "ես կուտեմ" },
      { pronoun: "tú", spanish: "comerás", armenian: "դու կուտես" },
      { pronoun: "él/ella/Usted", spanish: "comerá", armenian: "նա/Դուք կուտի" },
      { pronoun: "nosotros/as", spanish: "comeremos", armenian: "մենք կուտենք" },
      { pronoun: "vosotros/as", spanish: "comeréis", armenian: "դուք կուտեք" },
      { pronoun: "ellos/ellas/Ustedes", spanish: "comerán", armenian: "նրանք/Դուք կուտեն" }
    ]
  },
  {
    infinitive: "vivir",
    translation: "ապրել",
    regular: true,
    conjugations: [
      { pronoun: "yo", spanish: "viviré", armenian: "ես կապրեմ" },
      { pronoun: "tú", spanish: "vivirás", armenian: "դու կապրես" },
      { pronoun: "él/ella/Usted", spanish: "vivirá", armenian: "նա/Դուք կապրի" },
      { pronoun: "nosotros/as", spanish: "viviremos", armenian: "մենք կապրենք" },
      { pronoun: "vosotros/as", spanish: "viviréis", armenian: "դուք կապրեք" },
      { pronoun: "ellos/ellas/Ustedes", spanish: "vivirán", armenian: "նրանք/Դուք կապրեն" }
    ]
  }
];

export const irregularVerbs: VerbInfo[] = [
  {
    infinitive: "tener",
    translation: "ունենալ",
    regular: false,
    stem: "tendr",
    conjugations: [
      { pronoun: "yo", spanish: "tendré", armenian: "ես կունենամ" },
      { pronoun: "tú", spanish: "tendrás", armenian: "դու կունենաս" },
      { pronoun: "él/ella/Usted", spanish: "tendrá", armenian: "նա/Դուք կունենա" },
      { pronoun: "nosotros/as", spanish: "tendremos", armenian: "մենք կունենանք" },
      { pronoun: "vosotros/as", spanish: "tendréis", armenian: "դուք կունենաք" },
      { pronoun: "ellos/ellas/Ustedes", spanish: "tendrán", armenian: "նրանք/Դուք կունենան" }
    ]
  },
  {
    infinitive: "venir",
    translation: "գալ",
    regular: false,
    stem: "vendr",
    conjugations: [
      { pronoun: "yo", spanish: "vendré", armenian: "ես կգամ" },
      { pronoun: "tú", spanish: "vendrás", armenian: "դու կգաս" },
      { pronoun: "él/ella/Usted", spanish: "vendrá", armenian: "նա/Դուք կգա" },
      { pronoun: "nosotros/as", spanish: "vendremos", armenian: "մենք կգանք" },
      { pronoun: "vosotros/as", spanish: "vendréis", armenian: "դուք կգաք" },
      { pronoun: "ellos/ellas/Ustedes", spanish: "vendrán", armenian: "նրանք/Դուք կգան" }
    ]
  },
  {
    infinitive: "salir",
    translation: "դուրս գալ",
    regular: false,
    stem: "saldr",
    conjugations: [
      { pronoun: "yo", spanish: "saldré", armenian: "ես դուրս կգամ" },
      { pronoun: "tú", spanish: "saldrás", armenian: "դու դուրս կգաս" },
      { pronoun: "él/ella/Usted", spanish: "saldrá", armenian: "նա/Դուք դուրս կգա" },
      { pronoun: "nosotros/as", spanish: "saldremos", armenian: "մենք դուրս կգանք" },
      { pronoun: "vosotros/as", spanish: "saldréis", armenian: "դուք դուրս կգաք" },
      { pronoun: "ellos/ellas/Ustedes", spanish: "saldrán", armenian: "նրանք/Դուք դուրս կգան" }
    ]
  },
  {
    infinitive: "hacer",
    translation: "անել / պատրաստել",
    regular: false,
    stem: "har",
    conjugations: [
      { pronoun: "yo", spanish: "haré", armenian: "ես կանեմ" },
      { pronoun: "tú", spanish: "harás", armenian: "դու կանես" },
      { pronoun: "él", spanish: "hará", armenian: "նա կանի" },
      { pronoun: "nosotros", spanish: "haremos", armenian: "մենք կանենք" },
      { pronoun: "vosotros", spanish: "haréis", armenian: "դուք կանեք" },
      { pronoun: "ellos", spanish: "harán", armenian: "նրանք կանեն" }
    ]
  },
  {
    infinitive: "decir",
    translation: "ասել",
    regular: false,
    stem: "dir",
    conjugations: [
      { pronoun: "yo", spanish: "diré", armenian: "ես կասեմ" },
      { pronoun: "tú", spanish: "dirás", armenian: "դու կասես" },
      { pronoun: "él", spanish: "dirá", armenian: "նա կասի" },
      { pronoun: "nosotros", spanish: "diremos", armenian: "մենք կասենք" },
      { pronoun: "vosotros", spanish: "diréis", armenian: "դուք կասեք" },
      { pronoun: "ellos", spanish: "dirán", armenian: "նրանք կասեն" }
    ]
  }
];

// Data for our 6 Games
// Game 1: True / False Game questions
export const trueFalseQuestions: Question[] = [
  {
    id: "tf1",
    type: "true-false",
    prompt: "Futuro Simple-ում բոլոր բայերի համար վերջավորությունները նույնն են՝ անկախ նրանից, թե բայն ինչով է վերջանում (-ar, -er, -ir):",
    correctAnswer: "Ճիշտ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "Այո, տեքստի 3-րդ և 6-րդ կետերի համաձայն, Futuro Simple-ի վերջավորությունները նույնն են բոլոր խմբերի բայերի համար (-é, -ás, -á, -emos, -éis, -án):"
  },
  {
    id: "tf2",
    type: "true-false",
    prompt: "«hacer» բայի Futuro Simple արմատը «hacer-» է, օրինակ՝ yo haceré:",
    correctAnswer: "Սխալ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "«hacer»-ը անկանոն բայ է, և նրա ապառնի արմատը դառնում է «har-»: Ճիշտ ձևն է` yo haré:"
  },
  {
    id: "tf3",
    type: "true-false",
    prompt: "«Estará en casa» նախադասությունը կարող է նշանակել «Երևի նա տանն է» (ենթադրություն ներկայում)։",
    correctAnswer: "Ճիշտ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "Ճիշտ է! Իսպաներենում Futuro Simple-ը հաճախ օգտագործվում է ներկա ժամանակի նկատմամբ ենթադրություններ անելիս («երևի», «հավանաբար»)։"
  },
  {
    id: "tf4",
    type: "true-false",
    prompt: "«ir a + infinitivo» կառույցն ավելի շատ օգտագործվում է գրավոր, պաշտոնական խոսքում, քան Futuro Simple-ը։",
    correctAnswer: "Սխալ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "Ճիշտ հակառակը։ «ir a + infinitivo»-ն ավելի խոսակցական է և շատ հաճախ օգտագործվում է առօրյա խոսքում, մինչդեռ Futuro Simple-ը ավելի գրավոր ու պաշտոնական է։"
  },
  {
    id: "tf5",
    type: "true-false",
    prompt: "Futuro Perfecto-ն կազմվում է՝ haber-ի ապառնի ձևեր + participio (հարակատար դերբայ)։",
    correctAnswer: "Ճիշտ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "Ճիշտ է! Futuro Perfecto-ի բանաձևն է` haber Futuro Simple (habré, habrás...) + participio (hablado, hecho...):"
  },
  {
    id: "tf6",
    type: "true-false",
    prompt: "«decir» բայի participio ձևն է «decido»։",
    correctAnswer: "Սխալ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "«decir» բայի participio-ն անկանոն է և դառնում է «dicho»:"
  },
  {
    id: "tf7",
    type: "true-false",
    prompt: "«Te llamaré mañana» նշանակում է՝ «Ես քեզ վաղը կզանգեմ»։",
    correctAnswer: "Ճիշտ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "Այո, սա «llamar» բայի yo դեմքի ապառնի ձևն է՝ llamar + é = llamaré:"
  },
  {
    id: "tf8",
    type: "true-false",
    prompt: "«tendré» նշանակում է «ես կգամ»։",
    correctAnswer: "Սխալ է",
    options: ["Ճիշտ է", "Սխալ է"],
    explanation: "«tendré» նշանակում է «ես կունենամ» (tener բայից)։ «Ես կգամ»-ը կլինի «vendré» (venir բայից)։"
  }
];

// Game 2: Conjugation Builder Question (Stem + Ending builder)
export interface ConjugationBuilderChallenge {
  id: string;
  verb: string;
  meaning: string;
  pronoun: string;
  correctStem: string;
  correctEnding: string;
  stems: string[];
  endings: string[];
  fullCorrect: string;
  meaningArm: string;
}

export const conjugationBuilderChallenges: ConjugationBuilderChallenge[] = [
  {
    id: "cb1",
    verb: "hablar",
    meaning: "խոսել",
    pronoun: "yo",
    correctStem: "hablar",
    correctEnding: "é",
    stems: ["hablar", "habl", "hablaremos", "dir"],
    endings: ["é", "ás", "á", "emos"],
    fullCorrect: "hablaré",
    meaningArm: "ես կխոսեմ"
  },
  {
    id: "cb2",
    verb: "comer",
    meaning: "ուտել",
    pronoun: "nosotros/as",
    correctStem: "comer",
    correctEnding: "emos",
    stems: ["comer", "com", "comiremos", "tendr"],
    endings: ["é", "ás", "emos", "án"],
    fullCorrect: "comeremos",
    meaningArm: "մենք կուտենք"
  },
  {
    id: "cb3",
    verb: "tener",
    meaning: "ունենալ (անկանոն)",
    pronoun: "yo",
    correctStem: "tendr",
    correctEnding: "é",
    stems: ["tener", "ten", "tendr", "saldr"],
    endings: ["é", "ás", "á", "emos"],
    fullCorrect: "tendré",
    meaningArm: "ես կունենամ"
  },
  {
    id: "cb4",
    verb: "hacer",
    meaning: "անել (անկանոն)",
    pronoun: "tú",
    correctStem: "har",
    correctEnding: "ás",
    stems: ["hacer", "hac", "har", "dir"],
    endings: ["é", "ás", "á", "emos"],
    fullCorrect: "harás",
    meaningArm: "դու կանես"
  },
  {
    id: "cb5",
    verb: "venir",
    meaning: "գալ (անկանոն)",
    pronoun: "él / ella",
    correctStem: "vendr",
    correctEnding: "á",
    stems: ["venir", "ven", "vendr", "pondr"],
    endings: ["é", "ás", "á", "án"],
    fullCorrect: "vendrá",
    meaningArm: "նա կգա"
  },
  {
    id: "cb6",
    verb: "decir",
    meaning: "ասել (անկանոն)",
    pronoun: "ellos / ellas",
    correctStem: "dir",
    correctEnding: "án",
    stems: ["decir", "dec", "dir", "har"],
    endings: ["á", "emos", "éis", "án"],
    fullCorrect: "dirán",
    meaningArm: "նրանք կասեն"
  },
  {
    id: "cb7",
    verb: "vivir",
    meaning: "ապրել",
    pronoun: "vosotros/as",
    correctStem: "vivir",
    correctEnding: "éis",
    stems: ["vivir", "viv", "viviremos", "podr"],
    endings: ["é", "ás", "éis", "án"],
    fullCorrect: "viviréis",
    meaningArm: "դուք կապրեք"
  },
  {
    id: "cb8",
    verb: "poder",
    meaning: "կարողանալ (անկանոն)",
    pronoun: "nosotros",
    correctStem: "podr",
    correctEnding: "emos",
    stems: ["poder", "pod", "podr", "sabr"],
    endings: ["é", "ás", "emos", "án"],
    fullCorrect: "podremos",
    meaningArm: "մենք կկարողանանք"
  }
];

// Game 3: Fill in the Blanks questions
export const fillBlanksQuestions: Question[] = [
  {
    id: "fb1",
    type: "multiple-choice",
    prompt: "Mañana yo ______ español todos los días.",
    context: "Թարգմանություն՝ Վաղը ես ամեն օր իսպաներեն կսովորեմ։ (բայը՝ estudiar, դեմքը՝ yo)",
    correctAnswer: "estudiaré",
    options: ["estudiaré", "estudio", "estudiarás", "estudiaremos"],
    explanation: "Yo դեմքի համար ` estudiar + é = estudiaré:"
  },
  {
    id: "fb2",
    type: "multiple-choice",
    prompt: "El lunes iré ______ trabajo.",
    context: "Թարգմանություն՝ Երկուշաբթի ես աշխատանքի կգնամ։",
    correctAnswer: "al",
    options: ["el", "a la", "al", "en el"],
    explanation: "iré a + el trabajo = iré al trabajo (իսպաներենում a + el կրճատվում է և դառնում al)։"
  },
  {
    id: "fb3",
    type: "multiple-choice",
    prompt: "Carlos y yo ______ en España.",
    context: "Թարգմանություն՝ Կառլոսը և ես (մենք) կապրենք Իսպանիայում։ (բայը՝ vivir)",
    correctAnswer: "viviremos",
    options: ["viviré", "viviremos", "vivirán", "vivիր"],
    explanation: "Carlos y yo նշանակում է nosotros (մենք), ուստի vivir + emos = viviremos:"
  },
  {
    id: "fb4",
    type: "multiple-choice",
    prompt: "Mañana yo ______ tiempo para ayudarte.",
    context: "Թարգմանություն՝ Վաղը ես ժամանակ կունենամ քեզ օգնելու։ (բայը՝ tener (անկանոն), դեմքը՝ yo)",
    correctAnswer: "tendré",
    options: ["teneré", "tendré", "tengo", "tendrás"],
    explanation: "Tener-ի ապառնի արմատն է tendr-։ Ավելացնելով yo դեմքի -é վերջավորությունը ստանում ենք ` tendré:"
  },
  {
    id: "fb5",
    type: "multiple-choice",
    prompt: "Yo te ______ la verdad.",
    context: "Թարգմանություն՝ Ես քեզ ճշմարտությունը կասեմ։ (բայը՝ decir (անկանոն), դեմքը՝ yo)",
    correctAnswer: "diré",
    options: ["deciré", "diré", "digo", "dirás"],
    explanation: "Decir բայի ապառնի արմատն է dir-։ Ուստի yo diré:"
  },
  {
    id: "fb6",
    type: "multiple-choice",
    prompt: "Saldré de casa ______ las ocho.",
    context: "Թարգմանություն՝ Ես տնից դուրս կգամ ժամը ութին։ (ժամից առաջ դրվող նախդիրը)",
    correctAnswer: "a",
    options: ["en", "a", "de", "con"],
    explanation: "Ժամից առաջ միշտ օգտագործվում է «a» նախդիրը՝ a las ocho:"
  },
  {
    id: "fb7",
    type: "multiple-choice",
    prompt: "Para mañana yo habré ______ el trabajo.",
    context: "Թարգմանություն՝ Մինչև վաղը ես արդեն ավարտած կլինեմ աշխատանքը։ (բայը՝ terminar, Futuro Perfecto)",
    correctAnswer: "terminado",
    options: ["terminar", "terminado", "terminas", "hecho"],
    explanation: "Futuro Perfecto-ում Terminar-ի participio ձևն է՝ terminado (habré terminado):"
  },
  {
    id: "fb8",
    type: "multiple-choice",
    prompt: "Para mañana હું արդեն արած կլինեմ առաջադրանքը։ -> Para mañana habré ______ la tarea.",
    context: "հարակատար դերբայ «hacer» բայից (անկանոն)",
    correctAnswer: "hecho",
    options: ["hacido", "hecho", "hacer", "haremos"],
    explanation: "Hacer-ի participio ձևն անկանոն է՝ hecho (habré hecho):"
  }
];

// Game 4: Translation Duel with blocks (Sentence scramble)
export interface ScrambleChallenge {
  id: string;
  armenian: string;
  spanish: string;
  words: string[]; // blocks of words to sort
}

export const scrambleChallenges: ScrambleChallenge[] = [
  {
    id: "sc1",
    armenian: "Ես քեզ վաղը կզանգեմ։",
    spanish: "Te llamaré mañana.",
    words: ["Te", "llamaré", "mañana."]
  },
  {
    id: "sc2",
    armenian: "Մենք Իսպանիայում պաելյա կուտենք։",
    spanish: "Comeremos paella en España.",
    words: ["Comeremos", "paella", "en", "España."]
  },
  {
    id: "sc3",
    armenian: "Ես տնից դուրս կգամ ժամը ութին։",
    spanish: "Saldré de casa a las ocho.",
    words: ["Saldré", "de", "casa", "a", "las", "ocho."]
  },
  {
    id: "sc4",
    armenian: "Մինչև վաղը ես արդեն արած կլինեմ առաջադրանքը։",
    spanish: "Para mañana habré hecho la tarea.",
    words: ["Para", "mañana", "habré", "hecho", "la", "tarea."]
  },
  {
    id: "sc5",
    armenian: "Ամռանը մենք կհանգստանանք ծովափին։",
    spanish: "En verano descansaremos en la playa.",
    words: ["En", "verano", "descansaremos", "en", "la", "playa."]
  },
  {
    id: "sc6",
    armenian: "Ես չեմ կարողանա գալ այսօր։",
    spanish: "No podré venir hoy.",
    words: ["No", "podré", "venir", "hoy."]
  },
  {
    id: "sc7",
    armenian: "Վաղը շատ զբաղված օր կլինի։",
    spanish: "Mañana será un día muy ocupado.",
    words: ["Mañana", "será", "un", "día", "muy", "ocupado."]
  },
  {
    id: "sc8",
    armenian: "Դու ինձ հետ կխոսե՞ս։",
    spanish: "¿Hablarás conmigo?",
    words: ["¿Hablarás", "conmigo?"]
  }
];

// Game 5: Tense Classifier (Futuro Simple vs. Ir A + Infinitivo vs. Futuro Perfecto)
export interface ClassifierQuestion {
  id: string;
  sentence: string;
  translation: string;
  correctType: "Futuro Simple" | "Ir a + Infinitivo" | "Futuro Perfecto";
  explanation: string;
}

export const classifierQuestions: ClassifierQuestion[] = [
  {
    id: "cl1",
    sentence: "Voy a estudiar español mañana.",
    translation: "Ես պատրաստվում եմ իսպաներեն սովորել վաղը։",
    correctType: "Ir a + Infinitivo",
    explanation: "«Voy a + infinitivo» (voy a estudiar) կառույցն է, որը նշանակում է՝ «պատրաստվում եմ անել»։"
  },
  {
    id: "cl2",
    sentence: "Mañana estudiaré español.",
    translation: "Վաղը ես իսպաներեն կսովորեմ։",
    correctType: "Futuro Simple",
    explanation: "Սա «estudiar» բայի Futuro Simple (պարզ ապառնի) ժամանակն է (estudiaré):"
  },
  {
    id: "cl3",
    sentence: "Para mañana habré terminado el trabajo.",
    translation: "Մինչև վաղը ես արդեն ավարտած կլինեմ աշխատանքը։",
    correctType: "Futuro Perfecto",
    explanation: "Haber-ի ապառնի ձևը (habré) + participio-ն (terminado) կազմում են ապառնի ավարտված ժամանակը (Futuro Perfecto)։"
  },
  {
    id: "cl4",
    sentence: "Vamos a viajar a Madrid en verano.",
    translation: "Մենք պատրաստվում ենք Մադրիդ ճանապարհորդել ամռանը։",
    correctType: "Ir a + Infinitivo",
    explanation: "«Vamos a + infinitivo» (vamos a viajar) ձևն է, որն արտահայտում է ամենօրյա կամ խոսակցական մտադրություն։"
  },
  {
    id: "cl5",
    sentence: "A las ocho ya habremos llegado.",
    translation: "Ժամը ութին մենք արդեն հասած կլինենք։",
    correctType: "Futuro Perfecto",
    explanation: "«habremos llegado»-ն արտահայտում է գործողություն, որն ապագայի մի պահին արդեն ավարտված կլինի (Futuro Perfecto):"
  },
  {
    id: "cl6",
    sentence: "Viaջaremos a España el lunes.",
    translation: "Երկուշաբթի մենք Իսպանիա կճանապարհորդենք։",
    correctType: "Futuro Simple",
    explanation: "«viajaremos»-ը «viajar» բայի Futuro Simple ձևն է (մենք կճանապարհորդենք)։"
  },
  {
    id: "cl7",
    sentence: "Te llamaré más tarde.",
    translation: "Ես քեզ ավելի ուշ կզանգեմ։",
    correctType: "Futuro Simple",
    explanation: "«llamaré»-ն «llamar» բայի Futuro Simple (պարզ ապառնի) ձևն է։"
  },
  {
    id: "cl8",
    sentence: "Va a comer en una cafetería hoy.",
    translation: "Նա պատրաստվում է այսօր ուտել սրճարանում։",
    correctType: "Ir a + Infinitivo",
    explanation: "«Va a comer»-ը «ir + a + infinivo»-ի ձևն է (նա պատրաստվում է ուտել)։"
  }
];

// Game 6: Speed Quiz mixing elements (will be drawn randomly from a compiled set of the above + vocabulary keys)
export interface SpeedQuestion {
  id: string;
  prompt: string;
  options: string[];
  correctAnswer: string;
  type: string;
}

export const speedQuestions: SpeedQuestion[] = [
  {
    id: "sq1",
    prompt: "Ի՞նչ է նշանակում «mañana» բառը։",
    options: ["վաղը", "այսօր", "հաջորդ շաբաթ", "երեկ"],
    correctAnswer: "վաղը",
    type: "vocab"
  },
  {
    id: "sq2",
    prompt: "Ի՞նչ է նշանակում «pasado mañana» բառը։",
    options: ["վաղը", "մյուս օրը / վաղը չէ մյուս օրը", "շուտով", "մեկ ամսից"],
    correctAnswer: "մյուս օրը / վաղը չէ մյուս օրը",
    type: "vocab"
  },
  {
    id: "sq3",
    prompt: "Ընտրիր «tener» բայի ապառնի արմատը՝",
    options: ["tener-", "tendr-", "ten-", "tend-"],
    correctAnswer: "tendr-",
    type: "stem"
  },
  {
    id: "sq4",
    prompt: "Ընտրիր «hacer» բայի ապառնի արմատը՝",
    options: ["hacer-", "hac-", "har-", "hadr-"],
    correctAnswer: "har-",
    type: "stem"
  },
  {
    id: "sq5",
    prompt: "Ի՞նչ է նշանակում «querré»-ն։",
    options: ["ես կուզեմ", "ես կկարողանամ", "ես կանի", "ես կգամ"],
    correctAnswer: "ես կուզեմ",
    type: "translation"
  },
  {
    id: "sq6",
    prompt: "Ի՞նչ է նշանակում «habrá mucha gente»։",
    options: ["Շատ մարդ կլինի։", "Մարդիկ կգան։", "Ես շատ ժողովներ կունենամ։", "Շատ մարդիկ են խոսում։"],
    correctAnswer: "Շատ մարդ կլինի։",
    type: "translation"
  },
  {
    id: "sq7",
    prompt: "Ընտրիր «tú + comer» կանոնավոր ապառնի ձևը՝",
    options: ["comeré", "comerás", "comeremos", "comás"],
    correctAnswer: "comerás",
    type: "conjugation"
  },
  {
    id: "sq8",
    prompt: "Ընտրիր «él + hablar» կանոնավոր ապառնի ձևը՝",
    options: ["hablará", "hablaré", "hablarás", "hablaremos"],
    correctAnswer: "hablará",
    type: "conjugation"
  },
  {
    id: "sq9",
    prompt: "Ի՞նչ նախդիր է պակասում. «En verano descansaremos ____ la playa»:",
    options: ["en", "a", "de", "con"],
    correctAnswer: "en",
    type: "grammar"
  },
  {
    id: "sq10",
    prompt: "Ընտրիր «իրար հետ» (together) բառի իսպաներեն թարգմանությունը՝",
    options: ["juntos", "pronto", "luego", "antes"],
    correctAnswer: "juntos",
    type: "vocab"
  },
  {
    id: "sq11",
    prompt: "Ի՞նչ է Futuro Simple-ի վերջավորությունը nosotros (մենք) դեմքի համար՝",
    options: ["-emos", "-ás", "-á", "-án"],
    correctAnswer: "-emos",
    type: "grammar"
  },
  {
    id: "sq12",
    prompt: "Ո՞ր բայից է կազմված «saldré»-ն:",
    options: ["saber", "salir", "hacer", "poner"],
    correctAnswer: "salir",
    type: "matching"
  },
  {
    id: "sq13",
    prompt: "«սովորել» բայի իսպաներեն թարգմանությունը՝",
    options: ["estudiar", "comprar", "viajar", "llamar"],
    correctAnswer: "estudiar",
    type: "vocab"
  },
  {
    id: "sq14",
    prompt: "«կճանապարհորդեմ» իսպաներեն թարգմանությունը yo դեմքով՝",
    options: ["viajaré", "viajarás", "viajará", "viajaremos"],
    correctAnswer: "viajaré",
    type: "translation"
  },
  {
    id: "sq15",
    prompt: "Futuro Perfecto-ի ճիշտ թարգմանությունը՝ «Para el lunes habré escrito el texto»:",
    options: [
      "Մինչև երկուշաբթի ես արդեն գրած կլինեմ տեքստը։",
      "Երկուշաբթի ես կգրեմ տեքստը։",
      "Ես պատրաստվում եմ երկուշաբթի գրել տեքստը։",
      "Ես երկուշաբթի կսկսեմ գրել տեքստը։"
    ],
    correctAnswer: "Մինչև երկուշաբթի ես արդեն գրած կլինեմ տեքստը։",
    type: "translation"
  }
];
