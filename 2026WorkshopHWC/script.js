// const talkOrder = ["nordskova", "kulshammer", "liu", "odeho", "minamoto"];  //chronological order amongst all talks regardless of category

/**
 * @typedef {Object} TalkData
 * @property {string} author
 * @property {string} id // format XXX(/YZW_...)  XXX=surname(use _ for space), YZW=first name initial or other refined distinguish method
 * @property {string} affiliate
 * @property {string} [web]
 * @property {string} title
 * @property {string} abstract
 * @property {string} category - lecture, invited, contributed
 * @property {boolean} [tbc]
 * @property {number} timeIndex - chronological order in each category
 */
const speakersTalks = [
    {
        author: "Julian Külshammer",
        id: "kulshammer",
        affiliate: "Uppsala",
        web: "https://julian-kuelshammer.github.io/",
        title: `Highest weight categories, $A_\\infty$-algebras, and corings`,
        abstract: `In this lecture series, I will explain how $A_\\infty$-algebras and corings give rise to a notion of quiver with relations for the exact category of objects filtered by standard objects for a quasi-hereditary algebra. `,
        category: "lecture",
        timeIndex: 1,
    },
    {
        author: "Anya Nordskova",
        id: "nordskova",
        affiliate: "Kavli IPMU Tokyo",
        web: "https://anyanord.ru/",
        title: `Around abelian envelopes of exact categories`,
        abstract: `
I will discuss right/left abelian envelopes of exact categories, introduced by Bodzenta–Bondal (and essentially by Rump around the same time). We will begin with definitions, constructions and general properties. We will then discuss abelian envelopes in the context of highest weight categories, more concretely, we will see that highest weight categories are precisely the abelian envelopes of so-called thin exact categories. Moreover, Ringel duality can be interpreted as a duality between the right and left abelian envelopes of the same exact category. The rest of the course will be devoted to algebro-geometric examples and situations. If time permits, I will also mention some recent work of Bondal on so-called bibrachius categories, which provide another, more symmetric, universal construction of an abelian category associated to an exact one. The exposition will mainly follow the work of Bodzenta–Bondal, Rump, Bondal (and myself). 
`,
        category: "lecture",
        timeIndex: 0,
    },
    {
        author: "Toshitaka Aoki",
        id: "aoki",
        affiliate: "Kobe",
        title: `Reedy and quasi-hereditary structures on endomorphism algebras of interval modules`,
        abstract: `Reedy algebras were recently introduced by Dalezios and Šťovíček as linear analogues of Reedy categories. They are quasi-hereditary algebras, with the quasi-hereditary order induced by reversing the Reedy degree. On the other hand, motivated by topological data analysis, there has been growing interest in interval resolutions of representations of finite posets. Via projectivization, these resolutions can be studied as projective resolutions over the endomorphism algebra of the direct sum of all interval representations. In this talk, we first show that this endomorphism algebra admits a natural Reedy structure, whose degree is given by the cardinality of each interval. We then describe the associated standard and costandard modules in terms of the combinatorics of intervals. Using the Reedy structure, we determine the Ext groups between simple modules and obtain a combinatorial formula for the global dimension. As an application, we resolve conjectures on the interval-resolution global dimensions of rectangular grids.`,
        category: "invited",
        timeIndex: 0,
    },
    {
        author: "Shunsuke Hirota",
        id: "hirota",
        affiliate: "Kyoto",
        title: `On infinite-dimensional Khovanov arc algebras`,
        abstract: `Khovanov introduced arc algebras using a two-dimensional TQFT
in his construction of a categorification of tangle invariants.
Brundan--Stroppel subsequently established a natural graded Morita
equivalence between these algebras and certain level-two cyclotomic KLR
algebras of type A, revealing connections with Lie theory. Through this
connection, their quasi-hereditary analogues $K^m_n$, $K^\\infty_n$,
$K^{\\pm\\infty}_n$, and $K^{\\infty}_{\\infty}$ provide diagrammatic realizations
of various fundamental module categories arising in type A Lie theory,
together with certain exact functors on them. In this talk, we will
present concrete examples of arc algebras, including quiver
presentations, and illustrate phenomena specific to highest weight
categories beyond the finite setting.`,
        category: "invited",
        timeIndex: 0,
    },
    {
        author: "Junyang Liu",
        id: "liu",
        affiliate: "Tokyo",
        web: "https://webusers.imj-prg.fr/~junyang.liu/",
        title: `$A_\\infty$-deformations of zigzag algebras via Ginzburg dg algebras`,
        abstract: `We aim to give a short proof of the recent result due to Etgü--Lekili
(2017) and Lekili--Ueda (2021): the zigzag algebra of any finite tree
over a field of characteristic 0 is intrinsically formal if and only if
the tree is of type ADE. We also complete the proof of this result by
considering a field of arbitrary characteristic for type E, which was
still open.`,
        category: "invited",
        timeIndex: 1,
    },
    {
        author: "Hiroyuki Minamoto",
        id: "minamoto",
        affiliate: "Osaka Metropolitan",
        title: `Ringel duality and recollements`,
        abstract: `It was shown by Cline, Parshall, and Scott that the derived category of a quasi-hereditary algebra can be obtained from the derived categories of its residue fields through a sequence of recollements. We prove that the sequence of recollements associated with the Ringel dual of a quasi-hereditary algebra is obtained from that of the original algebra by a certain categorical operation. This observation provides a conceptual explanation of Krause's result identifying the double Ringel duality with Serre duality. It also allows us to extend the notion of Ringel duality to finite-dimensional algebras equipped with suitable sequences of recollements. Finally, we present explicit computations illustrating this generalized Ringel duality.`,
        category: "invited",
        timeIndex: 2,
    },
    {
        author: "Haruto Murata",
        id: "murata",
        affiliate: "Tokyo",
        web: "https://sites.google.com/view/hmurata/home/",
        title: `Affine highest weight structures on module categories over quiver Hecke algebras`,
        abstract: `The module categories over quiver Hecke algebras (or Khovanov-Lauda-Rouquier algebras) associated with symmetrizable generalized Cartan matrices provide a categorification of the quantum group. In this talk, we explain that the subcategory corresponding to the quantum unipotent subgroup determined by any element of the Weyl group is an affine highest weight category. This generalizes earlier works to arbitrary symmetrizable types and any coefficient field. The key ingredients of our proof are the explicit realization of standard modules, the injectivity of certain homomorphisms known as R-matrices, and computations in the Grothendieck ring (i.e., within the quantum group). `,
        category: "invited",
        timeIndex: 0,
    },
    {
        author: "Samuel Odeberg Hollifeldt",
        id: "odebergHoliifeldt",
        affiliate: "Uppsala",
        title: `Gluing of quasi-hereditary algebras and exact Borel subalgebras`,
        abstract: `In this talk, I will present a generalization of nodal gluing that allows us to glue certain pairs of algebras $A_1$ and $A_2$ along an intersection, 
        yielding a glued algebra $A$. It turns out that quasi-hereditary structures on $A$ correspond to a pairs of quasi-hereditary structures on $A_1$ and $A_2$ that fulfill certain compatibility conditions, 
        which generalizes a result in [Adachi-Chan-Kimura-Tsukamoto '25].  For a quasi-hereditary glued algebra $A$, one also has a correspondence between exact Borel subalgebras of $A$ and certain pairs of subalgebras of $A_1$ and $A_2$. 
        The main aim of the talk will be to provide insight into these correspondences of quasihereditary structures and exact Borel subalgebras of $A$.`,
        category: "invited",
        timeIndex: 0,
    },
    {
        author: "Ryu Tomonaga",
        id: "tomonaga",
        affiliate: "Tokyo",
        title: `Derived Auslander-Iyama correspondence from a global dimension perspective`,
        abstract: `This is joint work in progress with Gustavo Jasso. Over a perfect field
$k$, the derived Auslander–Iyama correspondence of Jasso and Muro (and
Muro in the case $d = 1$) classifies algebraic triangulated categories
admitting a $d\\mathbb{Z}$-cluster tilting object in terms of twisted
$(d+2)$-periodic Frobenius algebras, and establishes the uniqueness of
their dg enhancements. In this talk, we present a simplified proof that
avoids obstruction theory via the Auslander correspondence for
$d$-stable dg algebras, highlighting the role of the global dimension of
locally finite connective dg algebras. Focusing primarily on the case $d
= 1$ (where the $d\\mathbb{Z}$-cluster tilting condition reduces to
having an additive generator), we explain the main ideas and their
parallel with the classical Auslander correspondence.`,
        category: "invited",
        timeIndex: 0,
    },
];

const groupedList = speakersTalks.reduce(
    (res, item) => {
        res[item.category === "lecture" ? 0 : 1].talks.push(item);
        return res;
    },
    [
        { heading: "Lecture series 連続講演", talks: [] },
        { heading: "Invited lectures 招待講演", talks: [] },
    ],
);
// [
//     { heading: "Lecture series 連続講演", talks: speakers.filter(({category})=>category==="lecture") },
//     { heading: "Invited lectures 招待講演", talks: speakers.filter(({category})=>category==="lecture") },
//     // { heading: "Contributed talks 一般講演", talks: ... },
// ];

/**
 * @param  {TalkData} talkData
 * @return {HTMLElement} a details tag containing everything
 */
function talkDetails(talkData) {
    const hasAbstract = talkData.abstract.length > 0,
        hasTitle = talkData.title.length > 0;
    // console.log(talkData.id, " : hasAbs=", hasAbstract, " hasTitle=", hasTitle);
    const details = document.createElement(hasAbstract ? "details" : "div");
    details.classList.add("talk_details");
    details.setAttribute("id", talkData.id);
    details.setAttribute("aria-talkcategory", talkData.category);
    details.setAttribute("aria-talkorder", talkData.timeIndex);

    const summary = document.createElement(hasAbstract ? "summary" : "div");
    summary.classList.add(hasAbstract ? "talk_summary" : "talk_title_only");
    summary.textContent = `${talkData.author} (${talkData.affiliate})`;

    if (hasTitle) {
        const title = document.createElement("div");
        title.classList.add("subtitle");
        title.innerHTML = talkData.title;
        summary.appendChild(title);
    }
    details.appendChild(summary);

    if (hasAbstract) {
        const abstract = document.createElement("p");
        abstract.innerHTML = talkData.abstract;
        details.appendChild(abstract);
    }
    return details;
}

function sortListOfTalks(talks, order = "id") {
    let method = (a, b) => a.id.localeCompare(b.id);
    switch (order) {
        case "time":
            method = (a, b) => a.timeIndex - b.timeIndex;
            break;
        case "author":
            method = (a, b) => a.author.localeCompare(b.author);
            break;
    }
    return talks.toSorted(method);
}

function populateTalksHTML(grouped = true, order = "time") {
    // Update Speaker list on heading info
    const listDiv = document.getElementById("headingInfo_talk_list");
    listDiv.replaceChildren();
    for (const group of groupedList) {
        const eltHeading = document.createElement("h4");
        eltHeading.append(group.heading);
        const eltList = document.createElement("ul");
        eltList.classList.add("compact", "lineChangeAfter");
        for (const { author, affiliate, web } of sortListOfTalks(group.talks)) {
            const itm = document.createElement("li");
            itm.innerHTML =
                (web ? `<a href="${web}">` : "") +
                author +
                (web ? `</a>` : "") +
                ` (${affiliate})`;
            eltList.appendChild(itm);
        }
        listDiv.appendChild(eltHeading);
        listDiv.appendChild(eltList);
    }

    // Update Title & Abstract section
    const mother = document.getElementById("titleAbstractDiv");
    mother.replaceChildren();
    const fullList = grouped ? groupedList : { talks: speakersTalks };

    for (const group of fullList) {
        const container = document.createElement("div");
        container.classList.add("clamp");
        if (grouped) {
            const heading = document.createElement("h3");
            heading.textContent = group.heading;
            container.append(heading);
        }

        const sorted = sortListOfTalks(group.talks, order);
        for (const talk of sorted) {
            container.append(talkDetails(talk));
        }

        mother.append(container);
    }

    // re-render latex content
    renderMathInElement(document.body, {
        delimiters: [{ left: "$", right: "$", display: false }],
    });

    // add event to button
    document
        .getElementById("btnAbstractOpen")
        .addEventListener("click", (e) => {
            document
                .querySelectorAll("details.talk_details")
                .forEach((t) => (t.open = true));
        });
}

window.onload = function () {
    // assign time index first
    // for (let i = 0; i < talkOrder.length; i++) {
    //     for (const { talks } of groupedList) {
    //         const elt = talks.find(({ id }) => id === talkOrder[i]);
    //         if (elt !== undefined) {
    //             elt.timeIndex = i;
    //             break;
    //         }
    //     }
    // }
    // append HTML
    // *** switch to "time" when timetable is decided
    // populateTalksHTML(true, "time");
    populateTalksHTML(true, "alpha");
    // add events
    // *** use after timetable is decided
    // const orderOpts = document.querySelectorAll("input[name=order]");
    // for (const rad of orderOpts) {
    //     rad.addEventListener("change", (e) => {
    //         if (e.target.checked) {
    //             populateTalksHTML(true, e.target.value);
    //         }
    //     });
    // }
};
