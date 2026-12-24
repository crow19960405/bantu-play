import {claimDialog006} from '../v52/claim006.mjs';
import {isF3,chooseF3} from '../v52/f3-choice.mjs';
import {clean as cleanStudio50} from '../v50/model.mjs';
import * as studio50 from '../v50/atelier.mjs';
import {journal49} from '../v49/journal.mjs';
import {storyActor as npcActor45} from '../v45/residents.mjs';
import * as C45 from '../v45/creatures.mjs';

import {rememberSlot,readBeforeBoot} from '../v44/archive.mjs';
import {installV44,travelBar,handleV44,phoneGrid,saveActions,liveCard} from '../v44/core.mjs';
import * as N44 from '../v44/npc.mjs';
import * as bantuWorld44 from '../v44/world.mjs';
import * as bantuCombat44 from "../v44/battle.mjs";
(function() {
    let e = document.createElement(`link`).relList;
    if (e && e.supports && e.supports(`modulepreload`)) return;
    for (let e of document.querySelectorAll(`link[rel="modulepreload"]`)) n(e);
    new MutationObserver(e => {
        for (let t of e) if (t.type === `childList`) for (let e of t.addedNodes) e.tagName === `LINK` && e.rel === `modulepreload` && n(e);
    }).observe(document, {
        childList: !0,
        subtree: !0
    });
    function t(e) {
        let t = {};
        return e.integrity && (t.integrity = e.integrity), e.referrerPolicy && (t.referrerPolicy = e.referrerPolicy), 
        t.credentials = e.crossOrigin === `use-credentials` ? `include` : e.crossOrigin === `anonymous` ? `omit` : `same-origin`, 
        t;
    }
    function n(e) {
        if (e.ep) return;
        e.ep = !0;
        let n = t(e);
        fetch(e.href, n);
    }
})();

var e = [ {
    id: `hp`,
    name: `生命`
}, {
    id: `patk`,
    name: `物理攻擊`
}, {
    id: `pdef`,
    name: `物理防禦`
}, {
    id: `satk`,
    name: `特攻`
}, {
    id: `sdef`,
    name: `特防`
}, {
    id: `spe`,
    name: `速度`
} ], t = [ {
    id: `t01`,
    name: `火`,
    color: `#e25b3a`
}, {
    id: `t02`,
    name: `木`,
    color: `#5ea84a`
}, {
    id: `t03`,
    name: `水`,
    color: `#3aa7c9`
}, {
    id: `t04`,
    name: `雷`,
    color: `#f0c43a`
}, {
    id: `t05`,
    name: `土`,
    color: `#c48a4a`
}, {
    id: `t06`,
    name: `岩`,
    color: `#8d7b66`
}, {
    id: `t07`,
    name: `風`,
    color: `#7ec8c3`
}, {
    id: `t08`,
    name: `蟲`,
    color: `#a8b84a`
}, {
    id: `t09`,
    name: `霜`,
    color: `#9ad0e8`
}, {
    id: `t10`,
    name: `鋼`,
    color: `#9aa3ad`
}, {
    id: `t11`,
    name: `夜`,
    color: `#3a3f6b`
}, {
    id: `t12`,
    name: `仙`,
    color: `#f0a0c0`
}, {
    id: `t13`,
    name: `陣`,
    color: `#c44536`
}, {
    id: `t14`,
    name: `凡`,
    color: `#b0a898`
}, {
    id: `t15`,
    name: `靈`,
    color: `#6b5b95`
}, {
    id: `t16`,
    name: `毒`,
    color: `#8d5aa8`
}, {
    id: `t17`,
    name: `霧`,
    color: `#c5d0d6`
}, {
    id: `t18`,
    name: `陽`,
    color: `#f0c060`
}, {
    id: `t19`,
    name: `念`,
    color: `#d48ad4`
}, {
    id: `t20`,
    name: `陰`,
    color: `#4a3a6b`
}, {
    id: `t21`,
    name: `鐵`,
    color: `#6d7380`
}, {
    id: `t22`,
    name: `刺`,
    color: `#c46a4a`
}, {
    id: `t23`,
    name: `金`,
    color: `#e2b143`
}, {
    id: `t24`,
    name: `太極`,
    color: `#2b2e36`
} ], n = {
    order: [ `t01`, `t02`, `t03`, `t04`, `t05`, `t06`, `t07`, `t08`, `t09`, `t10`, `t11`, `t12`, `t13`, `t14`, `t15`, `t16`, `t17`, `t18`, `t19`, `t20`, `t21`, `t22`, `t23`, `t24` ],
    matrix: [ [ .5, 1, .5, 1, 1, .5, .5, 2, 2, .5, 2, 2, 1, 1, 1, 2, 1, .5, 1, .5, 1, 2, 2, .5 ], [ 1, .5, 2, 2, 2, 2, .5, 1, .5, 1, .5, .5, .5, .5, 2, 1, .5, 2, 2, 1, 1, .5, .5, 2 ], [ 2, .5, .5, 1, .5, 2, 1, 2, .5, 2, 1, .5, .5, 1, 1, 2, .5, 1, .5, 1, 2, .5, 1, 2 ], [ 2, .5, 2, .5, .5, .5, 2, 2, 2, 2, 1, .5, .5, 1, .5, 1, 2, 1, 2, .5, .5, 1, .5, .5 ], [ 2, .5, 2, 2, .5, .5, 1, .5, .5, 2, 1, .5, 2, .5, .5, 2, .5, 1, 2, 1, 2, .5, 1, 1 ], [ 2, .5, .5, 1, 2, .5, 2, .5, 1, .5, 1, 2, 1, .5, 2, 1, 1, 1, .5, 1, 1, .5, 1, 1 ], [ .5, 2, 2, .5, .5, .5, .5, .5, 2, .5, 2, 1, .5, 2, 2, 2, 2, 1, .5, 1, .5, .5, 1, 1 ], [ 1, .5, .5, 1, 2, .5, 1, .5, .5, .5, 1, .5, 2, 1, .5, 2, 2, 1, 2, 1, .5, .5, 2, 2 ], [ .5, 1, 2, 1, 2, 2, .5, .5, .5, 2, 1, 2, .5, 2, .5, .5, 2, 1, 2, 1, 1, 1, 1, 1 ], [ .5, .5, .5, .5, 2, 2, 2, 2, .5, .5, 1, 2, .5, 1, 1, 1, 2, 1, 1, 1, 2, 2, 2, .5 ], [ .5, 1, .5, 1, 2, .5, 1, .5, 2, 1, .5, .5, .5, 1, 2, 1, 2, 2, 2, .5, 2, 1, 1, .5 ], [ .5, .5, 2, 1, 2, .5, 1, 2, .5, .5, 2, .5, 2, 1, 2, .5, 2, .5, .5, 2, 1, 1, 1, .5 ], [ .5, 2, .5, .5, .5, 2, 1, .5, 2, 2, 2, .5, .5, 2, .5, .5, .5, 1, .5, 1, 2, .5, 2, .5 ], [ 1, 2, 1, 1, 2, 1, 2, 2, .5, .5, 1, .5, .5, 1, 1, 2, .5, 1, 2, 2, .5, .5, 1, 1 ], [ 1, .5, .5, 1, 2, .5, .5, 2, 2, 2, .5, 2, 2, .5, 2, 1, .5, .5, .5, 2, 1, 2, 1, 1 ], [ .5, .5, 1, 2, .5, .5, 1, .5, 2, 2, 2, 2, 2, 1, .5, .5, .5, 1, .5, 1, 1, 2, .5, 2 ], [ 2, 2, 2, .5, .5, .5, .5, .5, .5, 1, .5, 1, 2, 1, 2, 2, .5, .5, 2, 1, 1, 1, 1, 2 ], [ 1, .5, 1, 1, 1, 1, 1, 1, 2, 1, .5, 1, 1, 1, 2, 1, 2, .5, 1, 2, 1, 1, .5, .5 ], [ 2, 2, 1, 1, 2, 2, .5, .5, .5, 2, .5, 2, 1, 2, 2, 1, .5, 1, .5, 1, .5, 1, 1, 1 ], [ 2, 1, 1, 1, .5, 1, 1, 1, .5, 1, 1, 1, 1, .5, .5, 1, 1, 2, 2, .5, 1, 1, 1, .5 ], [ .5, 2, .5, .5, 1, 1, 1, .5, 2, .5, 1, 1, 1, 1, 1, .5, 1, 1, .5, 1, .5, 2, 1, .5 ], [ .5, 1, 1, 1, 1, .5, 2, 1, 1, .5, 1, 1, 2, 2, .5, 1, .5, 1, 1, 1, .5, .5, 1, 1 ], [ 1, 2, .5, .5, 1, .5, 2, 2, 1, .5, 1, 2, 1, 1, 1, 1, 1, 1, 1, 1, .5, .5, .5, 1 ], [ 2, .5, .5, 2, 1, 1, 1, .5, 1, 2, 1, 1, 2, 1, 1, .5, .5, 1, 1, 1, 2, 1, 1, .5 ] ]
}, r = [ {
    id: `youth`,
    name: `未進化幼體`,
    order: 1,
    breed: {
        success: .96,
        steps: 120,
        affection: 0,
        items: [],
        cooldownSteps: 50,
        cap: 13
    }
}, {
    id: `evolved`,
    name: `一般進化型`,
    order: 2,
    breed: {
        success: .89,
        steps: 160,
        affection: 0,
        items: [],
        cooldownSteps: 70,
        cap: 12
    }
}, {
    id: `special_evo`,
    name: `特殊進化型`,
    order: 3,
    breed: {
        success: .82,
        steps: 200,
        affection: 8,
        items: [],
        cooldownSteps: 90,
        cap: 11
    }
}, {
    id: `final`,
    name: `完全進化型`,
    order: 4,
    breed: {
        success: .75,
        steps: 240,
        affection: 16,
        items: [],
        cooldownSteps: 110,
        cap: 10
    }
}, {
    id: `special_final`,
    name: `特殊完全進化型態`,
    order: 5,
    breed: {
        success: .68,
        steps: 280,
        affection: 24,
        items: [ `nest_fiber` ],
        cooldownSteps: 130,
        cap: 9
    }
}, {
    id: `phantom`,
    name: `幻萌獸`,
    order: 6,
    breed: {
        success: .61,
        steps: 320,
        affection: 32,
        items: [ `nest_fiber` ],
        cooldownSteps: 150,
        cap: 8
    }
}, {
    id: `demigod`,
    name: `準神`,
    order: 7,
    breed: {
        success: .54,
        steps: 360,
        affection: 40,
        items: [ `nest_fiber` ],
        cooldownSteps: 170,
        cap: 7
    }
}, {
    id: `special_demigod`,
    name: `特殊準神`,
    order: 8,
    breed: {
        success: .47,
        steps: 400,
        affection: 48,
        items: [ `kin_fruit` ],
        cooldownSteps: 190,
        cap: 6
    }
}, {
    id: `small_god`,
    name: `小神獸`,
    order: 9,
    breed: {
        success: .4,
        steps: 440,
        affection: 56,
        items: [ `kin_fruit` ],
        cooldownSteps: 210,
        cap: 5
    }
}, {
    id: `god1`,
    name: `一級神`,
    order: 10,
    breed: {
        success: .33,
        steps: 480,
        affection: 64,
        items: [ `kin_fruit` ],
        cooldownSteps: 230,
        cap: 4
    }
}, {
    id: `forbidden`,
    name: `禁區神獸`,
    order: 11,
    breed: {
        success: .26,
        steps: 520,
        affection: 72,
        items: [ `kin_fruit` ],
        cooldownSteps: 250,
        cap: 3
    }
}, {
    id: `god2`,
    name: `二級神`,
    order: 12,
    breed: {
        success: .19,
        steps: 560,
        affection: 80,
        items: [ `kin_fruit` ],
        cooldownSteps: 270,
        cap: 2
    }
}, {
    id: `super_forbidden`,
    name: `超級禁區神獸`,
    order: 13,
    breed: {
        success: .12,
        steps: 600,
        affection: 88,
        items: [ `kin_fruit` ],
        cooldownSteps: 290,
        cap: 1
    }
} ], i = [ {
    id: `sunny`,
    name: `暖洋洋`,
    statMod: {
        hp: 1.06
    },
    affectionRate: 1.3,
    favoriteItem: `roselle`,
    flavor: `曬到太陽會哼一小段。`,
    quirk: {
        kind: `text_on_se`,
        text: `被剋到還是笑得出來。`
    },
    dive: 0,
    weight: 1
}, {
    id: `strict`,
    name: `一板一眼`,
    statMod: {
        pdef: 1.07,
        sdef: 1.04
    },
    affectionRate: .85,
    favoriteItem: `checklist`,
    flavor: `先把事情排進清單。`,
    dive: 0,
    weight: 1
}, {
    id: `clockout`,
    name: `想下班`,
    statMod: {
        hp: 1.08,
        spe: .94
    },
    affectionRate: 1.15,
    favoriteItem: `bento`,
    flavor: `眼皮很重，偶爾發呆。`,
    quirk: {
        kind: `skip`,
        chance: .08,
        text: `發了一下呆。`
    },
    dive: 0,
    weight: 1
}, {
    id: `prickly`,
    name: `嘴硬心軟`,
    statMod: {
        patk: 1.08
    },
    affectionRate: .8,
    favoriteItem: `chili`,
    flavor: `嘴上抱怨，還是會擋在前面。`,
    quirk: {
        kind: `text_on_se`,
        text: `哼，這一下不算。`
    },
    dive: 0,
    weight: 1
}, {
    id: `nosy`,
    name: `愛湊熱鬧`,
    statMod: {
        satk: 1.07
    },
    affectionRate: 1.25,
    favoriteItem: `lantern_candy`,
    flavor: `看到新面孔就湊過去。`,
    dive: 1,
    weight: 1
} ], a = {
    rarities: [ {
        id: `common`,
        name: `常見`,
        weight: 70,
        color: `#5c6b73`
    }, {
        id: `rare`,
        name: `稀有`,
        weight: 22,
        color: `#2b6cb0`
    }, {
        id: `legendary`,
        name: `傳說`,
        weight: 7,
        color: `#b7791f`
    }, {
        id: `mythic`,
        name: `神話`,
        weight: 1,
        color: `#9b2c2c`
    } ],
    traits: [ {
        id: `thick_face`,
        name: `厚臉皮`,
        rarity: `common`,
        polarity: `positive`,
        statMod: {
            pdef: 1.05
        },
        flavor: `挨打時不太在意。`,
        dive: 0
    }, {
        id: `glass_paw`,
        name: `玻璃爪`,
        rarity: `common`,
        polarity: `negative`,
        statMod: {
            patk: 1.08,
            pdef: .9
        },
        flavor: `出力很衝，也容易疼。`,
        dive: 0
    }, {
        id: `afraid_deep`,
        name: `怕深水`,
        rarity: `common`,
        polarity: `negative`,
        blocksDive: !0,
        flavor: `一看到深色的水就退後。`,
        dive: 0
    }, {
        id: `island_bond`,
        name: `島緣`,
        rarity: `rare`,
        polarity: `positive`,
        affectionRate: 1.3,
        flavor: `在島上特別安心。`,
        dive: 0
    }, {
        id: `sea_lung`,
        name: `海肺`,
        rarity: `rare`,
        polarity: `positive`,
        dive: 1,
        flavor: `換氣換得很慢。`
    }, {
        id: `tide_heart`,
        name: `潮心`,
        rarity: `legendary`,
        polarity: `positive`,
        grantDive: !0,
        dive: 1,
        flavor: `胸口跟著潮聲響。`
    }, {
        id: `soft_step`,
        name: `輕腳`,
        rarity: `rare`,
        polarity: `positive`,
        statMod: {
            spe: 1.06
        },
        flavor: `落地幾乎沒聲音。`,
        dive: 0
    }, {
        id: `ban_mark`,
        name: `禁紋`,
        rarity: `mythic`,
        polarity: `positive`,
        statMod: {
            satk: 1.1,
            hp: 1.04
        },
        dive: 1,
        flavor: `身上有一圈不該出現的紋。`
    } ]
}, o = JSON.parse(`[{"id":"t01_a","name":"澄火拍","type":"t01","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t01_b","name":"澄火息","type":"t01","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t01_c","name":"澄火鳴","type":"t01","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t01_d","name":"澄火勢","type":"t01","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t02_a","name":"新芽拍","type":"t02","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t02_b","name":"新芽息","type":"t02","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t02_c","name":"新芽鳴","type":"t02","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t02_d","name":"新芽勢","type":"t02","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t03_a","name":"潮汐拍","type":"t03","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t03_b","name":"潮汐息","type":"t03","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t03_c","name":"潮汐鳴","type":"t03","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t03_d","name":"潮汐勢","type":"t03","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t04_a","name":"雷紋拍","type":"t04","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t04_b","name":"雷紋息","type":"t04","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t04_c","name":"雷紋鳴","type":"t04","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t04_d","name":"雷紋勢","type":"t04","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t05_a","name":"沃土拍","type":"t05","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t05_b","name":"沃土息","type":"t05","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t05_c","name":"沃土鳴","type":"t05","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t05_d","name":"沃土勢","type":"t05","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t06_a","name":"岩殼拍","type":"t06","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t06_b","name":"岩殼息","type":"t06","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t06_c","name":"岩殼鳴","type":"t06","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t06_d","name":"岩殼勢","type":"t06","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t07_a","name":"長風拍","type":"t07","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t07_b","name":"長風息","type":"t07","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t07_c","name":"長風鳴","type":"t07","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t07_d","name":"長風勢","type":"t07","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t08_a","name":"甲鳴拍","type":"t08","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t08_b","name":"甲鳴息","type":"t08","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t08_c","name":"甲鳴鳴","type":"t08","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t08_d","name":"甲鳴勢","type":"t08","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t09_a","name":"薄霜拍","type":"t09","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t09_b","name":"薄霜息","type":"t09","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t09_c","name":"薄霜鳴","type":"t09","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t09_d","name":"薄霜勢","type":"t09","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t10_a","name":"鑄鐵拍","type":"t10","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t10_b","name":"鑄鐵息","type":"t10","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t10_c","name":"鑄鐵鳴","type":"t10","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t10_d","name":"鑄鐵勢","type":"t10","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t11_a","name":"幽火拍","type":"t11","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t11_b","name":"幽火息","type":"t11","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t11_c","name":"幽火鳴","type":"t11","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t11_d","name":"幽火勢","type":"t11","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t12_a","name":"幻霧拍","type":"t12","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t12_b","name":"幻霧息","type":"t12","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t12_c","name":"幻霧鳴","type":"t12","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t12_d","name":"幻霧勢","type":"t12","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t13_a","name":"武骨拍","type":"t13","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t13_b","name":"武骨息","type":"t13","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t13_c","name":"武骨鳴","type":"t13","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t13_d","name":"武骨勢","type":"t13","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t14_a","name":"常體拍","type":"t14","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t14_b","name":"常體息","type":"t14","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t14_c","name":"常體鳴","type":"t14","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t14_d","name":"常體勢","type":"t14","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t15_a","name":"龍脈拍","type":"t15","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t15_b","name":"龍脈息","type":"t15","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t15_c","name":"龍脈鳴","type":"t15","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t15_d","name":"龍脈勢","type":"t15","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t16_a","name":"毒霧拍","type":"t16","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t16_b","name":"毒霧息","type":"t16","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t16_c","name":"毒霧鳴","type":"t16","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t16_d","name":"毒霧勢","type":"t16","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t17_a","name":"夜行拍","type":"t17","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t17_b","name":"夜行息","type":"t17","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t17_c","name":"夜行鳴","type":"t17","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t17_d","name":"夜行勢","type":"t17","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t18_a","name":"星屑拍","type":"t18","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t18_b","name":"星屑息","type":"t18","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t18_c","name":"星屑鳴","type":"t18","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t18_d","name":"星屑勢","type":"t18","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t19_a","name":"音振拍","type":"t19","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t19_b","name":"音振息","type":"t19","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t19_c","name":"音振鳴","type":"t19","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t19_d","name":"音振勢","type":"t19","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t20_a","name":"時砂拍","type":"t20","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t20_b","name":"時砂息","type":"t20","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t20_c","name":"時砂鳴","type":"t20","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t20_d","name":"時砂勢","type":"t20","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t21_a","name":"磁針拍","type":"t21","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t21_b","name":"磁針息","type":"t21","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t21_c","name":"磁針鳴","type":"t21","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t21_d","name":"磁針勢","type":"t21","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t22_a","name":"脂木拍","type":"t22","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t22_b","name":"脂木息","type":"t22","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t22_c","name":"脂木鳴","type":"t22","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t22_d","name":"脂木勢","type":"t22","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t23_a","name":"鹽晶拍","type":"t23","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t23_b","name":"鹽晶息","type":"t23","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t23_c","name":"鹽晶鳴","type":"t23","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t23_d","name":"鹽晶勢","type":"t23","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"t24_a","name":"夢繭拍","type":"t24","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"t24_b","name":"夢繭息","type":"t24","category":"special","power":58,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"t24_c","name":"夢繭鳴","type":"t24","category":"special","power":82,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"t24_d","name":"夢繭勢","type":"t24","category":"status","power":0,"accuracy":100,"effect":"atk_up","show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"ink_flame","name":"墨焰","type":"t01","category":"special","power":55,"accuracy":100,"effect":"def_down","effectChance":0.3,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"got_it","name":"收訖","type":"t02","category":"physical","power":48,"accuracy":100,"effect":"def_up","effectChance":0.3,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"slack","name":"摸魚","type":"t03","category":"status","power":0,"accuracy":100,"healPercent":0.28,"show":{"action":"still","vfx":"glow","sfx":"soft"}},{"id":"clockout","name":"收工","type":"t03","category":"special","power":50,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"pearl","name":"珍珠彈","type":"t03","category":"special","power":45,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"wish","name":"心願焰","type":"t01","category":"special","power":64,"accuracy":100,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"rice","name":"稻穗打","type":"t02","category":"physical","power":60,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b01","name":"撲身頂","type":"t14","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b02","name":"爪爪撓","type":"t14","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b03","name":"尖嘴點","type":"t14","category":"physical","power":35,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b04","name":"咧嘴咬咬","type":"t14","category":"physical","power":55,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b05","name":"輕聲低鳴","type":"t14","category":"status","power":0,"accuracy":100,"effect":"atk_down","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b06","name":"兇眼盯","type":"t14","category":"status","power":0,"accuracy":100,"effect":"def_down","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b07","name":"尾巴甩甩","type":"t14","category":"status","power":0,"accuracy":100,"effect":"spd_down","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b08","name":"搖頭晃腦","type":"t14","category":"status","power":0,"accuracy":100,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b09","name":"暗暗憋氣","type":"t14","category":"status","power":0,"accuracy":100,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b10","name":"拍胸脯","type":"t14","category":"status","power":0,"accuracy":100,"effect":"def_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b11","name":"低吼壓場","type":"t14","category":"status","power":0,"accuracy":100,"effect":"atk_down","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b12","name":"豁命衝撞","type":"t14","category":"physical","power":90,"accuracy":85,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b13","name":"咻咻快跑","type":"t14","category":"status","power":0,"accuracy":100,"effect":"spd_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b14","name":"磨蹭討好","type":"t14","category":"status","power":0,"accuracy":100,"effect":"atk_down","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b15","name":"跺地示威","type":"t14","category":"status","power":0,"accuracy":100,"effect":"atk_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b16","name":"金曜閃","type":"t23","category":"special","power":65,"accuracy":100,"effect":"def_down","effectChance":0.1,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b17","name":"主管下令","type":"t23","category":"status","power":0,"accuracy":100,"effect":"satk_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b18","name":"水滴彈","type":"t03","category":"special","power":40,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b19","name":"泡泡圈圈","type":"t03","category":"special","power":30,"accuracy":100,"effect":"spd_down","effectChance":1,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b20","name":"急水衝撞","type":"t03","category":"physical","power":60,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b21","name":"浪花拍","type":"t03","category":"special","power":50,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b22","name":"漩渦水流","type":"t03","category":"special","power":70,"accuracy":100,"effect":"spd_down","effectChance":0.2,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b23","name":"大浪拍","type":"t03","category":"physical","power":85,"accuracy":90,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b24","name":"灰濤巨浪","type":"t03","category":"special","power":95,"accuracy":90,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b25","name":"青葉抽打","type":"t02","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b26","name":"葉片揮打","type":"t02","category":"physical","power":55,"accuracy":95,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b27","name":"日光回甘","type":"t02","category":"special","power":45,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b28","name":"刺藤纏身","type":"t02","category":"physical","power":70,"accuracy":100,"effect":"poison","effectChance":0.3,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b29","name":"木紋衝撞","type":"t02","category":"physical","power":60,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b30","name":"翠綠守護","type":"t02","category":"status","power":0,"accuracy":100,"effect":"def_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b31","name":"疾風葉旋","type":"t02","category":"physical","power":75,"accuracy":95,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b32","name":"雷珠彈","type":"t04","category":"special","power":40,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b33","name":"雷紋閃電","type":"t04","category":"special","power":80,"accuracy":100,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b34","name":"泥塊砸","type":"t05","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b35","name":"大岩丟擲","type":"t06","category":"physical","power":65,"accuracy":95,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b36","name":"大石砸落","type":"t06","category":"physical","power":95,"accuracy":85,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b37","name":"羽毛拍打","type":"t07","category":"physical","power":35,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b38","name":"疾風掃","type":"t07","category":"special","power":55,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b39","name":"轉圈風","type":"t07","category":"special","power":40,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b40","name":"俯身衝下","type":"t07","category":"physical","power":70,"accuracy":100,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b41","name":"颱風眼心","type":"t07","category":"special","power":95,"accuracy":80,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b42","name":"颱風降臨","type":"t07","category":"special","power":110,"accuracy":75,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b43","name":"小牙啃","type":"t08","category":"physical","power":50,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b44","name":"黏線纏","type":"t08","category":"status","power":0,"accuracy":95,"effect":"spd_down","effectChance":0.3,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b45","name":"竹節護身","type":"t08","category":"status","power":0,"accuracy":100,"effect":"def_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b46","name":"蟲蟲大集合","type":"t08","category":"physical","power":80,"accuracy":100,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b47","name":"蟲聲大合唱","type":"t08","category":"special","power":65,"accuracy":100,"effect":"sdef_down","effectChance":0.1,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b48","name":"冰晶衝撞","type":"t09","category":"physical","power":65,"accuracy":100,"effect":"chill","effectChance":0.1,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b49","name":"銅鑼迴響","type":"t10","category":"status","power":0,"accuracy":85,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b50","name":"徽章耀光","type":"t10","category":"special","power":60,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b51","name":"心靈漣漪","type":"t19","category":"special","power":50,"accuracy":100,"effect":"sdef_down","effectChance":0.1,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b52","name":"迷幻心術","type":"t19","category":"status","power":0,"accuracy":100,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b53","name":"靈光閃","type":"t19","category":"special","power":80,"accuracy":100,"effect":"sdef_down","effectChance":0.1,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b54","name":"巴掌拍","type":"t13","category":"physical","power":45,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b55","name":"腳尖踢","type":"t13","category":"physical","power":50,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b56","name":"鼓陣連打","type":"t13","category":"physical","power":18,"accuracy":90,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b57","name":"破岩拳","type":"t13","category":"physical","power":75,"accuracy":100,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b58","name":"猛虎撲殺","type":"t13","category":"physical","power":90,"accuracy":90,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b59","name":"毒煙瘴","type":"t16","category":"special","power":65,"accuracy":95,"effect":"poison","effectChance":0.3,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b60","name":"毒角戳","type":"t16","category":"physical","power":65,"accuracy":100,"effect":"poison","effectChance":0.3,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b61","name":"暗巷偷襲","type":"t11","category":"physical","power":60,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b62","name":"金羽閃","type":"t23","category":"special","power":40,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b63","name":"金翼衝撞","type":"t23","category":"physical","power":70,"accuracy":100,"effect":"def_down","effectChance":0.1,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b64","name":"墨金審判","type":"t23","category":"special","power":95,"accuracy":90,"effect":"sdef_down","effectChance":1,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b65","name":"陽光羽","type":"t18","category":"special","power":40,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b66","name":"曦光羽輝","type":"t18","category":"special","power":70,"accuracy":100,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b67","name":"晨曦光束","type":"t18","category":"special","power":80,"accuracy":100,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b68","name":"驕陽風暴","type":"t18","category":"special","power":95,"accuracy":90,"effect":"burn","effectChance":0.1,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b69","name":"刺殼撞","type":"t22","category":"physical","power":55,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b70","name":"鐵殼頂撞","type":"t21","category":"physical","power":65,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b71","name":"轉圈吹風","type":"t07","category":"special","power":45,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b72","name":"霜刺射","type":"t09","category":"physical","power":45,"accuracy":100,"effect":"chill","effectChance":0.1,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b73","name":"霜刺滾","type":"t09","category":"physical","power":80,"accuracy":95,"effect":"chill","effectChance":0.2,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b74","name":"晨星羽毛","type":"t12","category":"physical","power":40,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b75","name":"晨星羽舞","type":"t12","category":"special","power":90,"accuracy":95,"effect":"satk_down","effectChance":0.1,"show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"b76","name":"大地鼓震","type":"t05","category":"physical","power":85,"accuracy":95,"effect":"spd_down","effectChance":0.1,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b77","name":"夜幕爪","type":"t20","category":"physical","power":50,"accuracy":100,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b78","name":"霧氣吐息","type":"t17","category":"special","power":50,"accuracy":100,"show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"b79","name":"火絨爪","type":"t01","category":"physical","power":40,"accuracy":100,"effect":"burn","effectChance":0.1,"show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"b80","name":"灰燼打滾","type":"t01","category":"physical","power":55,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b81","name":"赤鬃突襲","type":"t01","category":"physical","power":65,"accuracy":100,"show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"b82","name":"捲毛披風","type":"t01","category":"status","power":0,"accuracy":100,"effect":"def_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b83","name":"烈焰利爪","type":"t01","category":"physical","power":80,"accuracy":100,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b84","name":"岩甲護身","type":"t06","category":"status","power":0,"accuracy":100,"effect":"def_up","effectChance":1,"show":{"action":"cast","vfx":"ring","sfx":"chime"}},{"id":"b85","name":"熔岩爪擊","type":"t06","category":"physical","power":80,"accuracy":95,"effect":"def_down","effectChance":0.1,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"b86","name":"火浣閃擊","type":"t01","category":"physical","power":100,"accuracy":90,"show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s01m1","name":"墨羽啄","type":"t23","category":"physical","power":40,"accuracy":100,"desc":"用墨色羽尖啄向對手。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s01m2","name":"金羽點","type":"t23","category":"special","power":40,"accuracy":100,"desc":"抖落一點金羽，打在對手身上。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s01m3","name":"領結威嚇","type":"t23","category":"status","power":0,"accuracy":100,"desc":"挺起小領結威嚇對手，降低對方防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_down","effectChance":1},{"id":"s01m4","name":"金墨連啄","type":"t23","category":"physical","power":62,"accuracy":100,"desc":"墨羽與金羽交替連啄。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s01m5","name":"主管巡羽","type":"t23","category":"special","power":74,"accuracy":100,"desc":"像巡視一樣展開金羽壓制對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s01m6","name":"金光振翅","type":"t23","category":"special","power":86,"accuracy":100,"desc":"振翅灑出刺眼金光。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s01m7","name":"墨金裁示","type":"t23","category":"special","power":98,"accuracy":100,"desc":"以墨金羽翼作出最後裁示。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s02m1","name":"執事踏步","type":"t23","category":"physical","power":40,"accuracy":100,"desc":"踏著整齊步伐撞向對手。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s02m2","name":"金邊羽刃","type":"t23","category":"special","power":42,"accuracy":100,"desc":"羽緣金邊化成薄刃。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s02m3","name":"一絲不苟","type":"t23","category":"status","power":0,"accuracy":100,"desc":"整理儀容，提升自己的防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s02m4","name":"背心衝撞","type":"t23","category":"physical","power":64,"accuracy":100,"desc":"穿著小背心全力衝撞。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s02m5","name":"金邊裁羽","type":"t23","category":"special","power":76,"accuracy":100,"desc":"金邊羽刃連續裁切。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s02m6","name":"執事號令","type":"t23","category":"status","power":0,"accuracy":100,"desc":"沉聲號令，提升自己的攻擊。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"atk_up","effectChance":1},{"id":"s02m7","name":"墨金禮讚","type":"t23","category":"special","power":100,"accuracy":100,"desc":"以完整禮儀放出墨金光輝。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s03m1","name":"總裁側目","type":"t23","category":"physical","power":42,"accuracy":100,"desc":"側目逼近後以羽肩撞擊。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s03m2","name":"墨印金光","type":"t23","category":"special","power":44,"accuracy":100,"desc":"蓋下墨印般的金光。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s03m3","name":"銅鈴定場","type":"t10","category":"status","power":0,"accuracy":100,"desc":"銅鈴一響，對手速度下降。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_down","effectChance":1},{"id":"s03m4","name":"金翼壓陣","type":"t23","category":"physical","power":66,"accuracy":100,"desc":"金翼橫掃壓住陣腳。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s03m5","name":"總裁裁示","type":"t23","category":"special","power":78,"accuracy":100,"desc":"以總裁架勢放出裁示金光。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s03m6","name":"墨印連審","type":"t10","category":"special","power":88,"accuracy":100,"desc":"連續落下墨印與金光。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s03m7","name":"墨金王座","type":"t23","category":"special","power":102,"accuracy":100,"desc":"展開墨金王座般的羽翼重擊。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s04m1","name":"柴犬撲撞","type":"t02","category":"physical","power":40,"accuracy":100,"desc":"短腿一蹬，撲上去頂撞。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s04m2","name":"青葉拍打","type":"t02","category":"special","power":40,"accuracy":100,"desc":"甩出一片青葉拍向對手。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s04m3","name":"搖尾撒葉","type":"t02","category":"status","power":0,"accuracy":100,"desc":"搖尾撒葉，降低對手命中般的攻勢。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"atk_down","effectChance":1},{"id":"s04m4","name":"木香連咬","type":"t02","category":"physical","power":62,"accuracy":100,"desc":"帶著木香連續咬住不放。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s04m5","name":"青葉飛旋","type":"t02","category":"special","power":74,"accuracy":100,"desc":"青葉旋轉成圈切向對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s04m6","name":"林間猛撲","type":"t02","category":"physical","power":86,"accuracy":100,"desc":"從林間猛撲並撞開對手。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s04m7","name":"森語長嚎","type":"t02","category":"special","power":96,"accuracy":100,"desc":"長嚎引來森語葉刃。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s05m1","name":"木紋頂撞","type":"t02","category":"physical","power":42,"accuracy":100,"desc":"以木紋額頭頂向對手。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s05m2","name":"年輪葉刃","type":"t02","category":"special","power":42,"accuracy":100,"desc":"年輪般的葉刃飛出。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s05m3","name":"樹皮護身","type":"t02","category":"status","power":0,"accuracy":100,"desc":"繃緊樹皮般的毛，提升防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s05m4","name":"木紋連撞","type":"t02","category":"physical","power":64,"accuracy":100,"desc":"連續用木紋肩背衝撞。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s05m5","name":"年輪迴旋","type":"t02","category":"special","power":76,"accuracy":100,"desc":"葉刃沿著年輪迴旋。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s05m6","name":"深根踏地","type":"t02","category":"physical","power":86,"accuracy":100,"desc":"踏地借根力撞飛對手。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s05m7","name":"森紋咆哮","type":"t02","category":"special","power":98,"accuracy":100,"desc":"木紋亮起，放出森紋咆哮。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s06m1","name":"老大肩撞","type":"t02","category":"physical","power":44,"accuracy":100,"desc":"老大架勢的肩撞。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s06m2","name":"翠冠葉刃","type":"t02","category":"special","power":44,"accuracy":100,"desc":"翠冠上的葉刃射出。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s06m3","name":"疾風抖毛","type":"t07","category":"status","power":0,"accuracy":100,"desc":"抖毛帶起疾風，提升速度。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_up","effectChance":1},{"id":"s06m4","name":"刺藤抽打","type":"t02","category":"physical","power":66,"accuracy":100,"desc":"甩出刺藤抽向對手。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s06m5","name":"木靈號令","type":"t02","category":"special","power":78,"accuracy":100,"desc":"木靈之力化成葉刃號令。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s06m6","name":"風葉交錯","type":"t07","category":"special","power":88,"accuracy":100,"desc":"風與葉交錯切割。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s06m7","name":"柴王鎮林","type":"t02","category":"special","power":102,"accuracy":100,"desc":"鎮住整片林子的終極葉暴。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s07m1","name":"灰貓爪擊","type":"t03","category":"physical","power":40,"accuracy":100,"desc":"伸出爪子快速抓擊。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s07m2","name":"水滴彈跳","type":"t03","category":"special","power":40,"accuracy":100,"desc":"彈出一顆水滴。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s07m3","name":"濕毛抖水","type":"t03","category":"status","power":0,"accuracy":100,"desc":"抖落水珠，降低對手速度。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_down","effectChance":1},{"id":"s07m4","name":"泡圈困步","type":"t03","category":"special","power":58,"accuracy":100,"desc":"泡泡圈住對手再拍散。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s07m5","name":"水紋貓躍","type":"t03","category":"physical","power":74,"accuracy":100,"desc":"踏水躍起撲擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s07m6","name":"連珠水彈","type":"t03","category":"special","power":84,"accuracy":100,"desc":"連續射出水彈。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s07m7","name":"灰潮撲岸","type":"t03","category":"special","power":96,"accuracy":100,"desc":"掀起一波灰潮撲向對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s08m1","name":"水紋爪","type":"t03","category":"physical","power":42,"accuracy":100,"desc":"帶著水紋的爪擊。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s08m2","name":"細浪拍","type":"t03","category":"special","power":42,"accuracy":100,"desc":"拍出一道細浪。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s08m3","name":"貓步踏水","type":"t03","category":"status","power":0,"accuracy":100,"desc":"踏水調整步伐，提升速度。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_up","effectChance":1},{"id":"s08m4","name":"浪花連拍","type":"t03","category":"special","power":64,"accuracy":100,"desc":"浪花連續拍打。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s08m5","name":"水紋旋身","type":"t03","category":"physical","power":76,"accuracy":100,"desc":"旋身帶起水紋撞擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s08m6","name":"潮聲連爪","type":"t03","category":"physical","power":86,"accuracy":100,"desc":"伴著潮聲連續爪擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s08m7","name":"灰貓大浪","type":"t03","category":"special","power":98,"accuracy":100,"desc":"喚起大浪壓向對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s09m1","name":"水靈撲擊","type":"t03","category":"physical","power":44,"accuracy":100,"desc":"水靈般輕巧撲擊。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s09m2","name":"漩心水箭","type":"t03","category":"special","power":44,"accuracy":100,"desc":"射出帶漩渦的水箭。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s09m3","name":"迷眼光波","type":"t19","category":"status","power":0,"accuracy":100,"desc":"水光晃眼，降低對手攻擊。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"atk_down","effectChance":1},{"id":"s09m4","name":"漩渦纏身","type":"t03","category":"special","power":66,"accuracy":100,"desc":"漩渦纏住對手再收緊。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s09m5","name":"水靈幻步","type":"t19","category":"special","power":76,"accuracy":100,"desc":"幻步之間放出水刃。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s09m6","name":"深漩吞浪","type":"t03","category":"special","power":88,"accuracy":100,"desc":"深漩吞浪後猛然炸開。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s09m7","name":"靈貓潮汐","type":"t03","category":"special","power":102,"accuracy":100,"desc":"潮汐隨靈貓心意壓境。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s10m1","name":"竹節頂","type":"t08","category":"physical","power":40,"accuracy":100,"desc":"用竹節頭頂撞。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s10m2","name":"嫩葉啃咬","type":"t02","category":"special","power":40,"accuracy":100,"desc":"咬碎嫩葉再噴向對手。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s10m3","name":"黏絲纏足","type":"t08","category":"status","power":0,"accuracy":100,"desc":"吐出黏絲，降低對手速度。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_down","effectChance":1},{"id":"s10m4","name":"竹節連頂","type":"t08","category":"physical","power":62,"accuracy":100,"desc":"竹節連續頂撞。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s10m5","name":"青竹穿刺","type":"t08","category":"physical","power":74,"accuracy":100,"desc":"青竹般尖端穿刺。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s10m6","name":"葉雨竹槍","type":"t02","category":"special","power":84,"accuracy":100,"desc":"葉雨中射出竹槍。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s10m7","name":"竹節齊鳴","type":"t08","category":"special","power":96,"accuracy":100,"desc":"全身竹節齊鳴震開對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s11m1","name":"大節衝撞","type":"t08","category":"physical","power":42,"accuracy":100,"desc":"以粗竹節衝撞。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s11m2","name":"竹葉飛刃","type":"t02","category":"special","power":42,"accuracy":100,"desc":"竹葉化成飛刃。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s11m3","name":"竹殼護身","type":"t08","category":"status","power":0,"accuracy":100,"desc":"縮緊竹殼，提升防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s11m4","name":"連節掃擊","type":"t08","category":"physical","power":64,"accuracy":100,"desc":"竹節橫掃連擊。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s11m5","name":"大竹穿刺","type":"t08","category":"physical","power":76,"accuracy":100,"desc":"大竹節全力穿刺。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s11m6","name":"竹林葉暴","type":"t02","category":"special","power":86,"accuracy":100,"desc":"竹林葉片暴起。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s11m7","name":"節節高鳴","type":"t08","category":"special","power":98,"accuracy":100,"desc":"竹節節節高鳴重擊。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s12m1","name":"蟲王角頂","type":"t08","category":"physical","power":44,"accuracy":100,"desc":"以蟲王短角頂撞。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s12m2","name":"毒花粉霧","type":"t16","category":"special","power":44,"accuracy":100,"desc":"噴出帶毒的花粉霧。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s12m3","name":"毒粉沾身","type":"t16","category":"status","power":0,"accuracy":100,"desc":"毒粉沾上對手，使其中毒。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"poison","effectChance":1},{"id":"s12m4","name":"竹甲衝陣","type":"t08","category":"physical","power":66,"accuracy":100,"desc":"竹甲護身後衝陣。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s12m5","name":"蟲王號角","type":"t08","category":"special","power":78,"accuracy":100,"desc":"號角聲化成衝擊。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s12m6","name":"毒竹交刺","type":"t16","category":"physical","power":88,"accuracy":100,"desc":"毒角與竹刺交錯突刺。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s12m7","name":"竹林蟲潮","type":"t08","category":"special","power":102,"accuracy":100,"desc":"喚起竹林蟲潮淹沒對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s13m1","name":"鵲羽拍","type":"t12","category":"physical","power":40,"accuracy":100,"desc":"用翅膀拍向對手。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s13m2","name":"晨星羽","type":"t12","category":"special","power":40,"accuracy":100,"desc":"抖落帶晨光的羽毛。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s13m3","name":"啾啾鳴叫","type":"t12","category":"status","power":0,"accuracy":100,"desc":"清亮鳴叫，降低對手攻擊。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"atk_down","effectChance":1},{"id":"s13m4","name":"旋羽切割","type":"t12","category":"special","power":62,"accuracy":100,"desc":"羽毛旋轉切割。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s13m5","name":"晨鵲俯衝","type":"t12","category":"physical","power":74,"accuracy":100,"desc":"自晨光中俯衝。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s13m6","name":"星羽連射","type":"t12","category":"special","power":86,"accuracy":100,"desc":"星羽連續射出。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s13m7","name":"鵲鳴破曉","type":"t12","category":"special","power":96,"accuracy":100,"desc":"破曉鵲鳴化成光羽。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s14m1","name":"藍翎拍擊","type":"t12","category":"physical","power":42,"accuracy":100,"desc":"藍翎翅膀重拍。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s14m2","name":"曦光羽","type":"t18","category":"special","power":44,"accuracy":100,"desc":"放出溫暖曦光羽。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s14m3","name":"翎后凝視","type":"t12","category":"status","power":0,"accuracy":100,"desc":"凝視對手，降低其防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_down","effectChance":1},{"id":"s14m4","name":"曦光連羽","type":"t18","category":"special","power":66,"accuracy":100,"desc":"曦光羽連續落下。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s14m5","name":"藍翎迴旋","type":"t12","category":"physical","power":76,"accuracy":100,"desc":"藍翎迴旋斬擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s14m6","name":"晨曦光束","type":"t18","category":"special","power":88,"accuracy":100,"desc":"聚起晨曦光束。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s14m7","name":"鵲后曦輪","type":"t18","category":"special","power":102,"accuracy":100,"desc":"展開曦輪照向對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s15m1","name":"火浣撲爪","type":"t01","category":"physical","power":40,"accuracy":100,"desc":"帶著火星的撲爪。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s15m2","name":"火絨彈","type":"t01","category":"special","power":40,"accuracy":100,"desc":"彈出一小團火絨。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s15m3","name":"灰燼打滾","type":"t01","category":"status","power":0,"accuracy":100,"desc":"打滾揚起灰燼，降低對手命中般的攻勢。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"atk_down","effectChance":1},{"id":"s15m4","name":"火絨連爪","type":"t01","category":"physical","power":62,"accuracy":100,"desc":"火絨爪連續抓擊。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s15m5","name":"赤尾甩火","type":"t01","category":"special","power":74,"accuracy":100,"desc":"赤尾甩出火弧。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s15m6","name":"浣火滾燃","type":"t01","category":"physical","power":86,"accuracy":100,"desc":"全身滾燃後撞上對手。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s15m7","name":"崽火燎原","type":"t01","category":"special","power":96,"accuracy":100,"desc":"小火燎成一片火浪。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s16m1","name":"赤鬃爪","type":"t01","category":"physical","power":42,"accuracy":100,"desc":"赤鬃下的利爪。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s16m2","name":"鬃火彈","type":"t01","category":"special","power":42,"accuracy":100,"desc":"鬃毛甩出火彈。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s16m3","name":"鬃毛燃起","type":"t01","category":"status","power":0,"accuracy":100,"desc":"鬃毛燃起，提升攻擊。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"atk_up","effectChance":1},{"id":"s16m4","name":"赤鬃突進","type":"t01","category":"physical","power":64,"accuracy":100,"desc":"赤鬃燃燒著突進。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s16m5","name":"浣火連彈","type":"t01","category":"special","power":76,"accuracy":100,"desc":"連續射出鬃火彈。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s16m6","name":"烈鬃衝撞","type":"t01","category":"physical","power":88,"accuracy":100,"desc":"烈鬃全力衝撞。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s16m7","name":"赤浣炎環","type":"t01","category":"special","power":98,"accuracy":100,"desc":"繞身炎環炸向對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s17m1","name":"俠客火爪","type":"t01","category":"physical","power":44,"accuracy":100,"desc":"俠客般俐落的火爪。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s17m2","name":"熔紋火矢","type":"t06","category":"special","power":44,"accuracy":100,"desc":"射出熔紋火矢。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s17m3","name":"捲毛披風","type":"t01","category":"status","power":0,"accuracy":100,"desc":"捲毛披風護身，提升防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s17m4","name":"烈焰利爪","type":"t01","category":"physical","power":68,"accuracy":100,"desc":"烈焰利爪連斬。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s17m5","name":"浣火俠斬","type":"t01","category":"physical","power":78,"accuracy":100,"desc":"俠客火斬。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s17m6","name":"熔岩爪擊","type":"t06","category":"physical","power":90,"accuracy":100,"desc":"熔岩般的爪擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s17m7","name":"火俠燎天","type":"t01","category":"special","power":102,"accuracy":100,"desc":"火勢燎天的終極一擊。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s18m1","name":"麥鼠門牙","type":"t11","category":"physical","power":40,"accuracy":100,"desc":"門牙用力啃咬。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s18m2","name":"麥殼彈","type":"t11","category":"special","power":38,"accuracy":100,"desc":"彈出堅硬麥殼。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s18m3","name":"夜色縮身","type":"t20","category":"status","power":0,"accuracy":100,"desc":"縮進夜色，提升防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s18m4","name":"麥浪滾撞","type":"t11","category":"physical","power":60,"accuracy":100,"desc":"像麥浪一樣滾撞。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s18m5","name":"夜爪偷襲","type":"t20","category":"physical","power":72,"accuracy":100,"desc":"夜色中突然爪擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s18m6","name":"麥香旋風","type":"t11","category":"special","power":84,"accuracy":100,"desc":"捲起麥香旋風。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s18m7","name":"倉鼠夜襲","type":"t20","category":"physical","power":96,"accuracy":100,"desc":"夜襲連擊要害。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s19m1","name":"螺殼頂","type":"t22","category":"physical","power":40,"accuracy":100,"desc":"用螺殼頂撞。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s19m2","name":"刺泡彈","type":"t03","category":"special","power":40,"accuracy":100,"desc":"刺邊泡泡彈向對手。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s19m3","name":"縮殼防禦","type":"t22","category":"status","power":0,"accuracy":100,"desc":"縮進刺殼，提升防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s19m4","name":"水刺連彈","type":"t03","category":"special","power":60,"accuracy":100,"desc":"水刺連續彈射。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s19m5","name":"刺螺旋撞","type":"t22","category":"physical","power":74,"accuracy":100,"desc":"旋轉螺殼撞擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s19m6","name":"礁邊浪刺","type":"t03","category":"special","power":84,"accuracy":100,"desc":"礁邊浪花帶刺打出。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s19m7","name":"刺螺潮旋","type":"t22","category":"physical","power":96,"accuracy":100,"desc":"潮水中高速旋撞。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s20m1","name":"鐵殼撞","type":"t22","category":"physical","power":44,"accuracy":100,"desc":"鐵殼正面衝撞。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s20m2","name":"礁浪衝","type":"t03","category":"special","power":44,"accuracy":100,"desc":"礁浪迎面衝來。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s20m3","name":"鐵殼閉守","type":"t22","category":"status","power":0,"accuracy":100,"desc":"閉緊鐵殼，提升防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s20m4","name":"岩礁投擲","type":"t06","category":"physical","power":66,"accuracy":100,"desc":"掀起岩礁砸向對手。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s20m5","name":"鐵礁旋殼","type":"t22","category":"physical","power":78,"accuracy":100,"desc":"鐵殼高速旋轉。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s20m6","name":"礁浪連衝","type":"t03","category":"special","power":88,"accuracy":100,"desc":"礁浪連續衝擊。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s20m7","name":"鐵螺鎮海","type":"t22","category":"physical","power":102,"accuracy":100,"desc":"鎮海般的鐵殼重擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s21m1","name":"石獅撲","type":"t05","category":"physical","power":40,"accuracy":100,"desc":"小石獅撲上去。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s21m2","name":"泥團砸","type":"t05","category":"special","power":40,"accuracy":100,"desc":"甩出泥團。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s21m3","name":"廟前跺腳","type":"t05","category":"status","power":0,"accuracy":100,"desc":"跺腳揚塵，降低對手速度。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_down","effectChance":1},{"id":"s21m4","name":"石獅連撲","type":"t05","category":"physical","power":62,"accuracy":100,"desc":"連續撲擊。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s21m5","name":"廟獅吼","type":"t05","category":"special","power":74,"accuracy":100,"desc":"廟前獅吼震開對手。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s21m6","name":"泥岩滾擊","type":"t05","category":"physical","power":86,"accuracy":100,"desc":"滾成泥岩撞上。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s21m7","name":"石獅鎮門","type":"t05","category":"special","power":96,"accuracy":100,"desc":"鎮門獅吼重擊。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s22m1","name":"鼓岩掌","type":"t13","category":"physical","power":44,"accuracy":100,"desc":"厚掌拍向對手。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s22m2","name":"岩鼓震","type":"t05","category":"special","power":44,"accuracy":100,"desc":"踏地震波。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s22m3","name":"鼓陣踏步","type":"t13","category":"status","power":0,"accuracy":100,"desc":"踏出鼓點，提升攻擊。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"atk_up","effectChance":1},{"id":"s22m4","name":"鼓陣連打","type":"t13","category":"physical","power":66,"accuracy":100,"desc":"鼓點般連續拍打。","show":{"action":"slam","vfx":"impact","sfx":"heavy"}},{"id":"s22m5","name":"岩獅擂鼓","type":"t05","category":"special","power":78,"accuracy":100,"desc":"擂鼓震波擴散。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s22m6","name":"大地鼓震","type":"t05","category":"special","power":90,"accuracy":100,"desc":"大地隨鼓聲震動。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s22m7","name":"鼓岩獅吼","type":"t13","category":"physical","power":102,"accuracy":100,"desc":"獅吼與鼓震同時落下。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s23m1","name":"雲朵撞","type":"t07","category":"physical","power":38,"accuracy":100,"desc":"軟綿綿地撞上去。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s23m2","name":"微風彈","type":"t07","category":"special","power":40,"accuracy":100,"desc":"彈出一小團風。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s23m3","name":"雲絮護身","type":"t07","category":"status","power":0,"accuracy":100,"desc":"雲絮裹身，提升防禦。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"def_up","effectChance":1},{"id":"s23m4","name":"旋風掃","type":"t07","category":"special","power":62,"accuracy":100,"desc":"旋風橫掃。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s23m5","name":"雲朵翻滾","type":"t07","category":"physical","power":72,"accuracy":100,"desc":"翻滾成雲團撞擊。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s23m6","name":"流雲連風","type":"t07","category":"special","power":84,"accuracy":100,"desc":"流雲帶起連續風刃。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s23m7","name":"雲海輕雷","type":"t07","category":"special","power":96,"accuracy":100,"desc":"雲海深處落下輕雷。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s24m1","name":"風寶角撞","type":"t07","category":"physical","power":42,"accuracy":100,"desc":"小角頂撞並帶風。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s24m2","name":"雷珠彈","type":"t04","category":"special","power":44,"accuracy":100,"desc":"彈出一顆雷珠。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s24m3","name":"風眼凝神","type":"t07","category":"status","power":0,"accuracy":100,"desc":"凝神聚風，提升速度。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_up","effectChance":1},{"id":"s24m4","name":"雷紋閃","type":"t04","category":"special","power":66,"accuracy":100,"desc":"雷紋一閃。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s24m5","name":"颱風旋身","type":"t07","category":"special","power":78,"accuracy":100,"desc":"旋身捲起颱風。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s24m6","name":"雷雲連珠","type":"t04","category":"special","power":90,"accuracy":100,"desc":"雷珠連成一線。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s24m7","name":"颱風寶怒","type":"t04","category":"special","power":104,"accuracy":100,"desc":"風雷同時爆發。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s25m1","name":"霜刺撞","type":"t09","category":"physical","power":40,"accuracy":100,"desc":"霜刺豎起撞向對手。","show":{"action":"lunge","vfx":"slash","sfx":"hit"}},{"id":"s25m2","name":"霜針射","type":"t09","category":"special","power":42,"accuracy":100,"desc":"射出細霜針。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s25m3","name":"霧氣吐息","type":"t17","category":"status","power":0,"accuracy":100,"desc":"吐出冷霧，降低對手速度。","show":{"action":"cast","vfx":"ring","sfx":"chime"},"effect":"spd_down","effectChance":1},{"id":"s25m4","name":"霜刺連射","type":"t09","category":"special","power":64,"accuracy":100,"desc":"霜針連續射出。","show":{"action":"ranged","vfx":"shot","sfx":"shot"}},{"id":"s25m5","name":"刺蝟霜滾","type":"t09","category":"physical","power":74,"accuracy":100,"desc":"縮成霜球滾撞。","show":{"action":"spin","vfx":"slash","sfx":"heavy"}},{"id":"s25m6","name":"霧凇封步","type":"t17","category":"special","power":84,"accuracy":100,"desc":"霧凇封住對手腳步。","show":{"action":"cast","vfx":"burst","sfx":"cast"}},{"id":"s25m7","name":"霜刺暴雪","type":"t09","category":"special","power":98,"accuracy":100,"desc":"霜刺化成小暴雪。","show":{"action":"cast","vfx":"burst","sfx":"cast"}}]`), s = JSON.parse(`[{"id":"clip","name":"收服夾","category":"capture","price":40,"desc":"對戰收服野生萌伴時使用，提供一般捕獲力。","effect":{"catchPower":1},"tags":[]},{"id":"cage","name":"捕獲籠","category":"capture","price":0,"desc":"對戰收服時使用，捕獲力高於收服夾，野生萌伴生命較高時也比較容易收服。","effect":{"catchPower":1.5},"tags":[]},{"id":"roselle","name":"洛神茶","category":"healing","price":30,"desc":"回復單隻萌伴 40% 生命，適合旅途中補血。","effect":{"healPercent":0.4},"tags":[]},{"id":"bento","name":"便當","category":"healing","price":80,"desc":"把單隻萌伴的生命補滿，也是旅途乾糧。","effect":{"fullHeal":true},"tags":[]},{"id":"dew","name":"清露","category":"status","price":40,"desc":"消除單隻萌伴的異常狀態。","effect":{"cureStatus":true},"tags":[]},{"id":"tide_bead","name":"潮珠","category":"held","price":120,"desc":"帶著時比較潛得下去。","effect":{"heldDive":1},"tags":[]},{"id":"frost_stone","name":"霜核","category":"evolution","price":200,"desc":"讓某些夥伴改變樣子。","effect":{"evolve":true},"tags":[]},{"id":"checklist","name":"空白清單","category":"personality","price":60,"desc":"送給萌伴可提升親密度，對方喜歡時效果更好。","effect":{"affection":8},"tags":[]},{"id":"chili","name":"小辣椒","category":"personality","price":40,"desc":"辣味點心，送給萌伴可提升親密度。","effect":{"affection":6},"tags":[]},{"id":"lantern_candy","name":"燈糖","category":"personality","price":40,"desc":"甜點，送給萌伴可提升親密度。","effect":{"affection":6},"tags":[]},{"id":"trait_cloth","name":"島紋布","category":"trait","price":150,"desc":"重新看看詞條。","effect":{"rerollTrait":true},"tags":[]},{"id":"persona_note","name":"個性箋","category":"personality","price":150,"desc":"換一種相處方式。","effect":{"rerollPersonality":true},"tags":[]},{"id":"nest_fiber","name":"巢絲","category":"breeding","price":80,"desc":"照顧幼伴時使用的墊料。","effect":{},"tags":[]},{"id":"kin_fruit","name":"親緣果","category":"breeding","price":180,"desc":"高階照顧幼伴時需要的果子。","effect":{},"tags":[]},{"id":"saddle","name":"布鞍","category":"mount","price":100,"desc":"騎陸地夥伴時比較穩。","effect":{"affection":2},"tags":[]},{"id":"float_board","name":"浮板","category":"mount","price":120,"desc":"給會游的夥伴。","effect":{},"tags":[]},{"id":"wind_ring","name":"風環","category":"mount","price":0,"desc":"拿到之後才能乘風。","effect":{"setFlag":"sky_ok"},"tags":["key"]},{"id":"burst_charm","name":"爆氣符","category":"transform","price":90,"desc":"對戰中特殊爆氣時消耗一張，讓萌伴暫時變強。","effect":{"transformId":"burst_plus"},"tags":[]},{"id":"giant_candy","name":"巨萌糖","category":"transform","price":90,"desc":"對戰中巨萌化時吃一顆，讓萌伴暫時變大變強。","effect":{"transformId":"giant"},"tags":[]},{"id":"awaken_shell","name":"覺醒貝","category":"transform","price":140,"desc":"古島覺醒的媒介。","effect":{"transformId":"awaken"},"tags":[]},{"id":"binder","name":"鑄綁絲","category":"key","price":20,"desc":"鍛造收服夾、進階收服籠與護具時使用的綁材。","effect":{},"tags":[]},{"id":"ore_01","name":"赤銅原礦","category":"key","price":0,"desc":"從委託裡拿到的赤銅原礦。","effect":{},"tags":["ore"]},{"id":"ingot_01","name":"赤銅精錠","category":"key","price":0,"desc":"煉過的赤銅精錠。","effect":{},"tags":["ingot"]},{"id":"token_01","name":"赤銅信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_02","name":"青晶原礦","category":"key","price":0,"desc":"從委託裡拿到的青晶原礦。","effect":{},"tags":["ore"]},{"id":"ingot_02","name":"青晶精錠","category":"key","price":0,"desc":"煉過的青晶精錠。","effect":{},"tags":["ingot"]},{"id":"token_02","name":"青晶信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_03","name":"星輝原礦","category":"key","price":0,"desc":"從委託裡拿到的星輝原礦。","effect":{},"tags":["ore"]},{"id":"ingot_03","name":"星輝精錠","category":"key","price":0,"desc":"煉過的星輝精錠。","effect":{},"tags":["ingot"]},{"id":"token_03","name":"星輝信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_04","name":"玄鐵原礦","category":"key","price":0,"desc":"從委託裡拿到的玄鐵原礦。","effect":{},"tags":["ore"]},{"id":"ingot_04","name":"玄鐵精錠","category":"key","price":0,"desc":"煉過的玄鐵精錠。","effect":{},"tags":["ingot"]},{"id":"token_04","name":"玄鐵信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_05","name":"月紋原礦","category":"key","price":0,"desc":"從委託裡拿到的月紋原礦。","effect":{},"tags":["ore"]},{"id":"ingot_05","name":"月紋精錠","category":"key","price":0,"desc":"煉過的月紋精錠。","effect":{},"tags":["ingot"]},{"id":"token_05","name":"月紋信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_06","name":"潮砂原礦","category":"key","price":0,"desc":"從委託裡拿到的潮砂原礦。","effect":{},"tags":["ore"]},{"id":"ingot_06","name":"潮砂精錠","category":"key","price":0,"desc":"煉過的潮砂精錠。","effect":{},"tags":["ingot"]},{"id":"token_06","name":"潮砂信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_07","name":"琥珀原礦","category":"key","price":0,"desc":"從委託裡拿到的琥珀原礦。","effect":{},"tags":["ore"]},{"id":"ingot_07","name":"琥珀精錠","category":"key","price":0,"desc":"煉過的琥珀精錠。","effect":{},"tags":["ingot"]},{"id":"token_07","name":"琥珀信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_08","name":"雲母原礦","category":"key","price":0,"desc":"從委託裡拿到的雲母原礦。","effect":{},"tags":["ore"]},{"id":"ingot_08","name":"雲母精錠","category":"key","price":0,"desc":"煉過的雲母精錠。","effect":{},"tags":["ingot"]},{"id":"token_08","name":"雲母信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_09","name":"墨玉原礦","category":"key","price":0,"desc":"從委託裡拿到的墨玉原礦。","effect":{},"tags":["ore"]},{"id":"ingot_09","name":"墨玉精錠","category":"key","price":0,"desc":"煉過的墨玉精錠。","effect":{},"tags":["ingot"]},{"id":"token_09","name":"墨玉信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"ore_10","name":"晨金原礦","category":"key","price":0,"desc":"從委託裡拿到的晨金原礦。","effect":{},"tags":["ore"]},{"id":"ingot_10","name":"晨金精錠","category":"key","price":0,"desc":"煉過的晨金精錠。","effect":{},"tags":["ingot"]},{"id":"token_10","name":"晨金信物","category":"key","price":0,"desc":"擊敗當地最強殿主後得到的信物。","effect":{},"tags":["token"]},{"id":"copper_cage","name":"赤銅收服籠","category":"capture","price":0,"desc":"對戰收服時使用，收服率顯著高於普通收服夾。","effect":{"catchPower":1.8},"tags":[]},{"id":"crystal_cage","name":"青晶收服籠","category":"capture","price":0,"desc":"對戰收服高階萌伴時使用，捕獲力高於赤銅收服籠。","effect":{"catchPower":2.3},"tags":[]},{"id":"sturdy_charm","name":"堅韌護符","category":"held","price":0,"desc":"讓萌伴帶上後，物理防禦與特防都會提高。","effect":{"statMod":{"pdef":1.12,"sdef":1.08}},"tags":[]},{"id":"calm_sachet","name":"回神香囊","category":"healing","price":0,"desc":"回復單隻萌伴 35% 生命，並消除異常狀態。","effect":{"healPercent":0.35,"cureStatus":true},"tags":[]}]`), c = [ {
    id: `smelt_01`,
    name: `煉赤銅錠`,
    station: `forge`,
    input: [ {
        item: `ore_01`,
        count: 3
    } ],
    output: {
        item: `ingot_01`,
        count: 1
    },
    desc: `把三塊赤銅原礦煉成一塊赤銅精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_02`,
    name: `煉青晶錠`,
    station: `forge`,
    input: [ {
        item: `ore_02`,
        count: 3
    } ],
    output: {
        item: `ingot_02`,
        count: 1
    },
    desc: `把三塊青晶原礦煉成一塊青晶精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_03`,
    name: `煉星輝錠`,
    station: `forge`,
    input: [ {
        item: `ore_03`,
        count: 3
    } ],
    output: {
        item: `ingot_03`,
        count: 1
    },
    desc: `把三塊星輝原礦煉成一塊星輝精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_04`,
    name: `煉玄鐵錠`,
    station: `forge`,
    input: [ {
        item: `ore_04`,
        count: 3
    } ],
    output: {
        item: `ingot_04`,
        count: 1
    },
    desc: `把三塊玄鐵原礦煉成一塊玄鐵精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_05`,
    name: `煉月紋錠`,
    station: `forge`,
    input: [ {
        item: `ore_05`,
        count: 3
    } ],
    output: {
        item: `ingot_05`,
        count: 1
    },
    desc: `把三塊月紋原礦煉成一塊月紋精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_06`,
    name: `煉潮砂錠`,
    station: `forge`,
    input: [ {
        item: `ore_06`,
        count: 3
    } ],
    output: {
        item: `ingot_06`,
        count: 1
    },
    desc: `把三塊潮砂原礦煉成一塊潮砂精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_07`,
    name: `煉琥珀錠`,
    station: `forge`,
    input: [ {
        item: `ore_07`,
        count: 3
    } ],
    output: {
        item: `ingot_07`,
        count: 1
    },
    desc: `把三塊琥珀原礦煉成一塊琥珀精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_08`,
    name: `煉雲母錠`,
    station: `forge`,
    input: [ {
        item: `ore_08`,
        count: 3
    } ],
    output: {
        item: `ingot_08`,
        count: 1
    },
    desc: `把三塊雲母原礦煉成一塊雲母精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_09`,
    name: `煉墨玉錠`,
    station: `forge`,
    input: [ {
        item: `ore_09`,
        count: 3
    } ],
    output: {
        item: `ingot_09`,
        count: 1
    },
    desc: `把三塊墨玉原礦煉成一塊墨玉精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `smelt_10`,
    name: `煉晨金錠`,
    station: `forge`,
    input: [ {
        item: `ore_10`,
        count: 3
    } ],
    output: {
        item: `ingot_10`,
        count: 1
    },
    desc: `把三塊晨金原礦煉成一塊晨金精錠，作為鍛造進階收服籠與護具的材料。`
}, {
    id: `craft_clip`,
    name: `鑄收服夾`,
    desc: `用冒險取得的鑄綁絲做成收服夾。對戰收服野生萌伴時使用，提供一般捕獲力。`,
    station: `forge`,
    input: [ {
        item: `binder`,
        count: 2
    } ],
    output: {
        item: `clip`,
        count: 1
    }
}, {
    id: `craft_copper_cage`,
    name: `赤銅收服籠`,
    desc: `用鑄綁絲和赤銅精錠做成赤銅收服籠。對戰收服時使用，收服率顯著高於普通收服夾。`,
    station: `forge`,
    input: [ {
        item: `binder`,
        count: 2
    }, {
        item: `ingot_01`,
        count: 1
    } ],
    output: {
        item: `copper_cage`,
        count: 1
    }
}, {
    id: `craft_crystal_cage`,
    name: `青晶收服籠`,
    desc: `用鑄綁絲和青晶精錠做成青晶收服籠。對戰收服高階萌伴時使用，捕獲力高於赤銅收服籠。`,
    station: `forge`,
    input: [ {
        item: `binder`,
        count: 3
    }, {
        item: `ingot_02`,
        count: 1
    } ],
    output: {
        item: `crystal_cage`,
        count: 1
    }
}, {
    id: `craft_sturdy_charm`,
    name: `堅韌護符`,
    desc: `用鑄綁絲和墨玉精錠做成堅韌護符。讓萌伴帶上後，實戰時比較耐打。`,
    station: `forge`,
    input: [ {
        item: `binder`,
        count: 1
    }, {
        item: `ingot_09`,
        count: 1
    } ],
    output: {
        item: `sturdy_charm`,
        count: 1
    }
}, {
    id: `craft_calm_sachet`,
    name: `回神香囊`,
    desc: `用鑄綁絲和赤銅精錠做成回神香囊。旅途中使用，可回復生命並消除異常狀態。`,
    station: `forge`,
    input: [ {
        item: `binder`,
        count: 1
    }, {
        item: `ingot_01`,
        count: 1
    } ],
    output: {
        item: `calm_sachet`,
        count: 1
    }
} ], l = [ {
    id: `focus`,
    name: `凝神`,
    desc: `物理攻擊稍微提高。`,
    statMod: {
        patk: 1.05
    }
}, {
    id: `guard`,
    name: `守勢`,
    desc: `物理防禦稍微提高。`,
    statMod: {
        pdef: 1.05
    }
}, {
    id: `flow`,
    name: `順流`,
    desc: `特攻稍微提高。`,
    statMod: {
        satk: 1.05
    }
}, {
    id: `handy`,
    name: `手巧`,
    desc: `製作時多得到一份。`,
    craftBonus: 1
} ], u = JSON.parse(`[{"id":1,"name":"墨墨","types":["t23"],"tier":"youth","stage":1,"evolvesTo":2,"evolveLevel":20,"epithet":"主管威嚴","desc":"總是戴著黑色小領結，走路抬頭挺胸，像個巡視公司的小主管。羽毛在陽光下閃著淡淡金光，生氣時會豎起羽毛。","habitat":"城鎮","eggGroups":["t01","circle"],"ride":null,"sprite":{"body":"bird","stage":1,"main":"#2b2e36","sub":"#14161c","accent":"#e2b143","belly":"#f3efe4","eye":"angry","accent2":"#d64545","gear":["sunglasses","vest","tie"]},"learnset":[{"level":1,"move":"s01m1"},{"level":1,"move":"s01m2"},{"level":7,"move":"s01m3"},{"level":14,"move":"s01m4"},{"level":20,"move":"s01m5"},{"level":30,"move":"s01m6"},{"level":40,"move":"s01m7"}],"placeholder":false,"babyId":1,"implemented":true,"batch":1,"base":{"hp":55,"patk":52,"pdef":48,"satk":66,"sdef":50,"spe":59},"catchRate":52,"baseExp":40,"present":{"art":{"kind":"image","url":"./assets/sprites/001.png"}}},{"id":2,"name":"墨金執事","types":["t23"],"tier":"evolved","stage":2,"evolvesTo":3,"evolveLevel":42,"epithet":"主管威嚴","desc":"進化後穿上黑色小背心與領結，成為稱職的執事。翅膀邊緣鑲著細細的金邊，把事情處理得一絲不苟。","habitat":"城鎮","eggGroups":["t01","circle"],"ride":null,"sprite":{"body":"bird","stage":2,"main":"#2b2e36","sub":"#3a342c","accent":"#e2b143","belly":"#f4efe4","eye":"angry","accent2":"#d64545","gear":["sunglasses_on","coat","tie"]},"placeholder":false,"babyId":1,"implemented":true,"batch":1,"base":{"hp":70,"patk":68,"pdef":62,"satk":90,"sdef":68,"spe":80},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s02m1"},{"level":1,"move":"s02m2"},{"level":7,"move":"s02m3"},{"level":14,"move":"s02m4"},{"level":20,"move":"s02m5"},{"level":30,"move":"s02m6"},{"level":40,"move":"s02m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/002.png"}}},{"id":3,"name":"墨金總裁","types":["t23","t10"],"tier":"final","stage":3,"epithet":"主管威嚴","desc":"夜空中最有氣勢的烏鴉總裁，胸前別著發亮的金屬徽章，領結扣也是金屬做的。據說牠一聲令下，整座大廳都會安靜下來。","habitat":"城鎮","eggGroups":["t01","circle"],"ride":null,"sprite":{"body":"bird","stage":3,"main":"#241f28","sub":"#6b1d2a","accent":"#e6c15a","belly":"#f4efe4","eye":"angry","gear":["cape","crown","tie"]},"placeholder":false,"babyId":1,"implemented":true,"batch":1,"base":{"hp":85,"patk":84,"pdef":80,"satk":114,"sdef":86,"spe":98},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"s03m1"},{"level":1,"move":"s03m2"},{"level":7,"move":"s03m3"},{"level":14,"move":"s03m4"},{"level":20,"move":"s03m5"},{"level":30,"move":"s03m6"},{"level":40,"move":"s03m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/003.png"}}},{"id":4,"name":"阿柴","types":["t02"],"tier":"youth","stage":1,"evolvesTo":5,"evolveLevel":20,"epithet":"講義氣","desc":"笑容像在傻笑的柴犬，脖子上圍著一條風格化的葉形布料圍巾（用布料做成葉子形狀），其實非常講義氣。主人遇到危險時，會第一個衝到前面。","habitat":"田園","eggGroups":["t02","circle"],"ride":null,"sprite":{"body":"canid","stage":1,"main":"#e8923a","sub":"#f6e2c4","accent":"#6aa7e0","belly":"#f4efe4","eye":"joy","accent2":"#2c3e68","gear":["glasses","shirt","clipboard"]},"learnset":[{"level":1,"move":"s04m1"},{"level":1,"move":"s04m2"},{"level":7,"move":"s04m3"},{"level":14,"move":"s04m4"},{"level":20,"move":"s04m5"},{"level":30,"move":"s04m6"},{"level":40,"move":"s04m7"}],"placeholder":false,"babyId":4,"implemented":true,"batch":1,"base":{"hp":58,"patk":68,"pdef":54,"satk":42,"sdef":50,"spe":58},"catchRate":52,"baseExp":40,"present":{"art":{"kind":"image","url":"./assets/sprites/004.png"}}},{"id":5,"name":"木紋柴犬","types":["t02"],"tier":"evolved","stage":2,"evolvesTo":6,"evolveLevel":42,"epithet":"講義氣","desc":"葉形布料圍巾變大了，跑起來會飄出淡淡草木香。個性依然忠厚，最喜歡在果園裡追著蝴蝶跑。","habitat":"田園","eggGroups":["t02","circle"],"ride":null,"sprite":{"body":"canid","stage":2,"main":"#e8923a","sub":"#f6e2c4","accent":"#4a6ea8","belly":"#f4efe4","eye":"joy","gear":["glasses","jacket","clipboard"]},"placeholder":false,"babyId":4,"implemented":true,"batch":1,"base":{"hp":74,"patk":88,"pdef":70,"satk":52,"sdef":66,"spe":80},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s05m1"},{"level":1,"move":"s05m2"},{"level":7,"move":"s05m3"},{"level":14,"move":"s05m4"},{"level":20,"move":"s05m5"},{"level":30,"move":"s05m6"},{"level":40,"move":"s05m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/005.png"}}},{"id":6,"name":"木靈柴老大","types":["t02","t07"],"tier":"final","stage":3,"epithet":"講義氣","desc":"守護果園與森林的柴犬老大，奔跑時捲起一陣帶草木香的旋風，葉形布料圍巾像披風一樣飛揚。據說牠曾獨自守住山道，保護一整個村莊的人。","habitat":"田園","eggGroups":["t02","circle"],"ride":{"kind":"land","speed":1.55},"sprite":{"body":"canid","stage":3,"main":"#e8923a","sub":"#f6e2c4","accent":"#2f3e56","belly":"#f4efe4","eye":"joy","gear":["glasses","suit"]},"placeholder":false,"babyId":4,"implemented":true,"batch":1,"base":{"hp":90,"patk":116,"pdef":86,"satk":66,"sdef":84,"spe":100},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"s06m1"},{"level":1,"move":"s06m2"},{"level":7,"move":"s06m3"},{"level":14,"move":"s06m4"},{"level":20,"move":"s06m5"},{"level":30,"move":"s06m6"},{"level":40,"move":"s06m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/006.png"}}},{"id":7,"name":"灰灰","types":["t03"],"tier":"youth","stage":1,"evolvesTo":8,"evolveLevel":20,"epithet":"月香水","desc":"灰色虎斑小貓，腳掌踩過的地方會留下濕濕的小梅花印。好奇心很重，常偷偷跟著人走到海邊。","habitat":"水域","eggGroups":["t03","circle"],"ride":null,"sprite":{"body":"feline","stage":1,"main":"#b7bcc6","sub":"#f7f4ef","accent":"#8fd0b8","belly":"#f4efe4","eye":"big","pattern":"tabby","gear":["hoodie","badge"]},"learnset":[{"level":1,"move":"s07m1"},{"level":1,"move":"s07m2"},{"level":7,"move":"s07m3"},{"level":14,"move":"s07m4"},{"level":20,"move":"s07m5"},{"level":30,"move":"s07m6"},{"level":40,"move":"s07m7"}],"placeholder":false,"babyId":7,"implemented":true,"batch":1,"base":{"hp":52,"patk":46,"pdef":48,"satk":70,"sdef":58,"spe":56},"catchRate":52,"baseExp":40,"present":{"art":{"kind":"image","url":"./assets/sprites/007.png"}}},{"id":8,"name":"水紋灰貓","types":["t03"],"tier":"evolved","stage":2,"evolvesTo":9,"evolveLevel":42,"epithet":"月香水","desc":"動作像水流一樣柔順，跑過水面也不會沉下去。喜歡在雨夜坐在屋頂，看海浪一波一波拍上岸。","habitat":"水域","eggGroups":["t03","circle"],"ride":null,"sprite":{"body":"feline","stage":2,"main":"#b7bcc6","sub":"#f7f4ef","accent":"#8fd0b8","belly":"#f4efe4","eye":"sleepy","pattern":"tabby","gear":["hoodie","coffee"]},"placeholder":false,"babyId":7,"implemented":true,"batch":1,"base":{"hp":68,"patk":58,"pdef":62,"satk":92,"sdef":78,"spe":72},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s08m1"},{"level":1,"move":"s08m2"},{"level":7,"move":"s08m3"},{"level":14,"move":"s08m4"},{"level":20,"move":"s08m5"},{"level":30,"move":"s08m6"},{"level":40,"move":"s08m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/008.png"}}},{"id":9,"name":"灰水靈貓","types":["t03","t19"],"tier":"final","stage":3,"epithet":"月香水","desc":"傳說在滿月的漲潮夜現身的貓，能用水面映出對手的心思。牠身邊的海水會跟著牠的心情起伏。","habitat":"水域","eggGroups":["t03","circle"],"ride":null,"sprite":{"body":"feline","stage":3,"main":"#aeb4bf","sub":"#f7f4ef","accent":"#6fbfa4","belly":"#f4efe4","eye":"sleepy","pattern":"tabby","gear":["cape","badge"]},"placeholder":false,"babyId":7,"implemented":true,"batch":1,"base":{"hp":84,"patk":70,"pdef":76,"satk":118,"sdef":106,"spe":92},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"s09m1"},{"level":1,"move":"s09m2"},{"level":7,"move":"s09m3"},{"level":14,"move":"s09m4"},{"level":20,"move":"s09m5"},{"level":30,"move":"s09m6"},{"level":40,"move":"s09m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/009.png"}}},{"id":10,"name":"竹節仔","types":["t08","t02"],"tier":"youth","stage":1,"evolvesTo":11,"evolveLevel":18,"epithet":"偽裝枝條","desc":"身體細長像竹枝的小蟲，停在竹林裡時很難被發現。受到驚嚇會左右搖晃，假裝自己是被風吹動的枝條。","habitat":"山林","eggGroups":["t03"],"ride":null,"sprite":{"body":"bivalve","stage":1,"main":"#d7c4a4","sub":"#f4efe4","accent":"#7eb8c9","belly":"#f4efe4","eye":"bead"},"placeholder":false,"babyId":10,"implemented":true,"batch":1,"base":{"hp":52,"patk":55,"pdef":42,"satk":30,"sdef":40,"spe":46},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s10m1"},{"level":1,"move":"s10m2"},{"level":7,"move":"s10m3"},{"level":14,"move":"s10m4"},{"level":20,"move":"s10m5"},{"level":30,"move":"s10m6"},{"level":40,"move":"s10m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/010.png"}}},{"id":11,"name":"大竹節蟲","types":["t08","t02"],"tier":"evolved","stage":2,"epithet":"偽裝枝條","desc":"長大後身體變粗，前腳有小刺。會用身體夾住樹枝，倒掛著睡覺，晚上才出來吃葉子。","habitat":"山林","eggGroups":["t06"],"ride":null,"sprite":{"body":"bivalve","stage":2,"main":"#8d7b66","sub":"#d7c4a4","accent":"#5e8d9a","belly":"#f4efe4","eye":"bead","gear":["shell"]},"placeholder":false,"babyId":10,"implemented":true,"batch":1,"base":{"hp":65,"patk":73,"pdef":57,"satk":41,"sdef":54,"spe":55},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s11m1"},{"level":1,"move":"s11m2"},{"level":7,"move":"s11m3"},{"level":14,"move":"s11m4"},{"level":20,"move":"s11m5"},{"level":30,"move":"s11m6"},{"level":40,"move":"s11m7"}],"evolvesTo":12,"evolveLevel":42,"present":{"art":{"kind":"image","url":"./assets/sprites/011.png"}}},{"id":12,"name":"竹林蟲王","types":["t08","t16"],"tier":"youth","stage":3,"epithet":"偽裝枝條","desc":"竹林裡的蟲王，頭上有一根尖角，會分泌帶毒的汁液保護竹林。遇到敵人時會豎起全身，發出響亮的蟲鳴。","habitat":"山林","eggGroups":["t06","circle"],"ride":{"kind":"land","speed":1.35},"sprite":{"body":"lion","stage":1,"main":"#d8c7a2","sub":"#8d7b66","accent":"#c44848","belly":"#f4efe4","eye":"joy","gear":["bell"]},"placeholder":false,"babyId":12,"implemented":true,"batch":1,"base":{"hp":82,"patk":104,"pdef":76,"satk":52,"sdef":70,"spe":86},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s12m1"},{"level":1,"move":"s12m2"},{"level":7,"move":"s12m3"},{"level":14,"move":"s12m4"},{"level":20,"move":"s12m5"},{"level":30,"move":"s12m6"},{"level":40,"move":"s12m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/012.png"}}},{"id":13,"name":"啾啾鵲","types":["t12"],"tier":"special_evo","stage":1,"epithet":"晨鳴鳥","desc":"一大早在屋簷上叫個不停的小鵲鳥，尾巴短短的。個性活潑，喜歡收集亮晶晶的小東西。長大後會直接變成藍翎鵲后。","habitat":"山林","eggGroups":["t06","circle"],"ride":{"kind":"land","speed":1.7},"sprite":{"body":"lion","stage":2,"main":"#cbb892","sub":"#6e6254","accent":"#c44848","belly":"#f4efe4","eye":"normal","gear":["bell","collar"]},"placeholder":false,"babyId":12,"implemented":true,"batch":1,"base":{"hp":58,"patk":62,"pdef":46,"satk":46,"sdef":46,"spe":76},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s13m1"},{"level":1,"move":"s13m2"},{"level":7,"move":"s13m3"},{"level":14,"move":"s13m4"},{"level":20,"move":"s13m5"},{"level":30,"move":"s13m6"},{"level":40,"move":"s13m7"}],"evolvesTo":14,"evolveLevel":20,"present":{"art":{"kind":"image","url":"./assets/sprites/013.png"}}},{"id":14,"name":"藍翎鵲后","types":["t12","t18"],"tier":"youth","stage":3,"epithet":"晨鳴鳥","desc":"鵲鳥群的女王，羽毛會吸收清晨的陽光，再化成光束放出。尾羽極長，飛過天空時像一道藍色的光。","habitat":"山林","eggGroups":["t07"],"ride":null,"sprite":{"body":"cloud","stage":1,"main":"#e7eef2","sub":"#9fd4e0","accent":"#5b6d7a","belly":"#f4efe4","eye":"angry"},"placeholder":false,"babyId":14,"implemented":true,"batch":1,"base":{"hp":84,"patk":60,"pdef":66,"satk":108,"sdef":82,"spe":90},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s14m1"},{"level":1,"move":"s14m2"},{"level":7,"move":"s14m3"},{"level":14,"move":"s14m4"},{"level":20,"move":"s14m5"},{"level":30,"move":"s14m6"},{"level":40,"move":"s14m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/014.png"}}},{"id":15,"name":"火浣崽","types":["t01"],"tier":"evolved","stage":2,"epithet":"浣火絨","desc":"傳說中住在火山的火浣熊寶寶，圓滾滾的身體軟綿綿的，怎麼燒都不會著火。頭上和尾巴上會燃起小火焰，喜歡在溫熱的火山灰裡打滾，滾完一身灰也不在乎。","habitat":"高山","eggGroups":["t07"],"ride":{"kind":"fly","speed":2.1},"sprite":{"body":"cloud","stage":2,"main":"#d5e2ea","sub":"#7ec8c3","accent":"#3d4a5c","belly":"#f4efe4","eye":"angry","gear":["swirl"]},"placeholder":false,"babyId":14,"implemented":true,"batch":1,"base":{"hp":52,"patk":64,"pdef":50,"satk":38,"sdef":45,"spe":80},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s15m1"},{"level":1,"move":"s15m2"},{"level":7,"move":"s15m3"},{"level":14,"move":"s15m4"},{"level":20,"move":"s15m5"},{"level":30,"move":"s15m6"},{"level":40,"move":"s15m7"}],"evolvesTo":16,"evolveLevel":20,"present":{"art":{"kind":"image","url":"./assets/sprites/015.png"}}},{"id":16,"name":"赤鬃浣","types":["t01"],"tier":"youth","stage":2,"evolvesTo":17,"evolveLevel":42,"epithet":"浣火絨","desc":"身體變得修長，眼神變得銳利，眼睛周圍有淡淡的眼罩花紋。紅白捲毛從頸後垂到背後，像一件短披風，毛領和尾巴上會燃起小火焰。牠會在火山灰裡快速穿梭，像年輕的獵手一樣追蹤獵物。","habitat":"高山","eggGroups":["t01","circle"],"ride":null,"sprite":{"body":"lantern","stage":1,"main":"#f2d27a","sub":"#e25b3a","accent":"#8c3a32","belly":"#f4efe4","eye":"joy"},"placeholder":false,"babyId":16,"implemented":true,"batch":1,"base":{"hp":64,"patk":88,"pdef":62,"satk":46,"sdef":56,"spe":104},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s16m1"},{"level":1,"move":"s16m2"},{"level":7,"move":"s16m3"},{"level":14,"move":"s16m4"},{"level":20,"move":"s16m5"},{"level":30,"move":"s16m6"},{"level":40,"move":"s16m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/016.png"}}},{"id":17,"name":"浣火俠","types":["t01","t06"],"tier":"evolved","stage":3,"epithet":"浣火絨","desc":"火山深處的火浣鼠俠客，身形修長，動作快得只留下一道紅影。頭頂燃著火焰，紅白捲毛像戰袍一樣在身後翻飛，捲毛間也燃著火焰，尾巴末端同樣燃著火。據說牠一閃而過，火山灰才跟著揚起。","habitat":"高山","eggGroups":["t01","circle"],"ride":null,"sprite":{"body":"lantern","stage":2,"main":"#f6e2a0","sub":"#e25b3a","accent":"#6b1d2a","belly":"#f4efe4","eye":"normal","gear":["ribbon"]},"placeholder":false,"babyId":16,"implemented":true,"batch":1,"base":{"hp":80,"patk":118,"pdef":78,"satk":58,"sdef":72,"spe":134},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s17m1"},{"level":1,"move":"s17m2"},{"level":7,"move":"s17m3"},{"level":14,"move":"s17m4"},{"level":20,"move":"s17m5"},{"level":30,"move":"s17m6"},{"level":40,"move":"s17m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/017.png"}}},{"id":18,"name":"麥麥鼠","types":["t11","t20"],"tier":"youth","stage":1,"epithet":"麥袋客","desc":"愛偷麥子的小壞蛋，背上背著一個小麥袋，尾巴捲著偷來的麥穗。被發現時會裝傻，然後趁人不注意溜走。","habitat":"田園","eggGroups":["t02","circle"],"ride":{"kind":"land","speed":1.55},"sprite":{"body":"deer","stage":1,"main":"#c48a4a","sub":"#f6e2c4","accent":"#6b4a2a","belly":"#f4efe4","eye":"big"},"placeholder":false,"babyId":18,"implemented":true,"batch":1,"base":{"hp":56,"patk":64,"pdef":52,"satk":34,"sdef":46,"spe":68},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s18m1"},{"level":1,"move":"s18m2"},{"level":7,"move":"s18m3"},{"level":14,"move":"s18m4"},{"level":20,"move":"s18m5"},{"level":30,"move":"s18m6"},{"level":40,"move":"s18m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/018.png"}}},{"id":19,"name":"刺螺仔","types":["t03","t22"],"tier":"evolved","stage":1,"epithet":"刺殼護身","desc":"黏在珊瑚灣礁岩上的小海螺，殼上長滿尖刺。漲潮時會伸出小觸手，退潮時縮進殼裡。","habitat":"水域","eggGroups":["t02","circle"],"ride":{"kind":"land","speed":1.85},"sprite":{"body":"deer","stage":2,"main":"#b4783a","sub":"#f6e2c4","accent":"#5a3e28","belly":"#f4efe4","eye":"normal","gear":["antler"]},"placeholder":false,"babyId":18,"implemented":true,"batch":1,"base":{"hp":60,"patk":50,"pdef":82,"satk":46,"sdef":62,"spe":30},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s19m1"},{"level":1,"move":"s19m2"},{"level":7,"move":"s19m3"},{"level":14,"move":"s19m4"},{"level":20,"move":"s19m5"},{"level":30,"move":"s19m6"},{"level":40,"move":"s19m7"}],"evolvesTo":20,"evolveLevel":20,"present":{"art":{"kind":"image","url":"./assets/sprites/019.png"}}},{"id":20,"name":"鐵礁螺","types":["t03","t06"],"tier":"youth","stage":3,"epithet":"刺殼護身","desc":"殼像生鐵一樣又硬又重，表面有鏽紅色的紋路。漲潮時會慢慢移動，退潮後又安靜地待在礁岩上。","habitat":"水域","eggGroups":["t08"],"ride":null,"sprite":{"body":"cicada","stage":1,"main":"#7d9a55","sub":"#d7e2a8","accent":"#3d4a32","belly":"#f4efe4","eye":"bead"},"placeholder":false,"babyId":20,"implemented":true,"batch":1,"base":{"hp":86,"patk":80,"pdef":120,"satk":62,"sdef":100,"spe":32},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s20m1"},{"level":1,"move":"s20m2"},{"level":7,"move":"s20m3"},{"level":14,"move":"s20m4"},{"level":20,"move":"s20m5"},{"level":30,"move":"s20m6"},{"level":40,"move":"s20m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/020.png"}}},{"id":21,"name":"廟獅囝","types":["t05"],"tier":"evolved","stage":2,"epithet":"獅吼威儀","desc":"原型是獅子（真實動物）。幼年獅子，鬃毛蓬鬆捲曲，額頭有一枚小小的雲紋印記。平常愛玩愛鬧，遇到壞人時會發出響亮的獅吼，腳步踩得地面咚咚響。","habitat":"城鎮","eggGroups":["t08"],"ride":null,"sprite":{"body":"cicada","stage":2,"main":"#5e7a3a","sub":"#e2b143","accent":"#2c3824","belly":"#f4efe4","eye":"normal","gear":["armor"]},"placeholder":false,"babyId":20,"implemented":true,"batch":1,"base":{"hp":60,"patk":58,"pdef":62,"satk":42,"sdef":56,"spe":52},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s21m1"},{"level":1,"move":"s21m2"},{"level":7,"move":"s21m3"},{"level":14,"move":"s21m4"},{"level":20,"move":"s21m5"},{"level":30,"move":"s21m6"},{"level":40,"move":"s21m7"}],"evolvesTo":22,"evolveLevel":20,"present":{"art":{"kind":"image","url":"./assets/sprites/021.png"}}},{"id":22,"name":"鼓岩獅","types":["t05","t13"],"tier":"youth","stage":3,"epithet":"獅吼威儀","desc":"原型是獅子（真實動物）。成長為守護城門的巨型獅子守護獸，鬃毛厚重。牠一聲獅吼，整座城門都會微微震動，傳說牠曾獨自守住城門，不讓惡人通過。","habitat":"城鎮","eggGroups":["t09"],"ride":null,"sprite":{"body":"citrus","stage":1,"main":"#f2d27a","sub":"#9fd4e0","accent":"#e07a5f","belly":"#f4efe4","eye":"joy"},"placeholder":false,"babyId":22,"implemented":true,"batch":1,"base":{"hp":100,"patk":100,"pdef":94,"satk":50,"sdef":82,"spe":62},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s22m1"},{"level":1,"move":"s22m2"},{"level":7,"move":"s22m3"},{"level":14,"move":"s22m4"},{"level":20,"move":"s22m5"},{"level":30,"move":"s22m6"},{"level":40,"move":"s22m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/022.png"}}},{"id":23,"name":"雲朵朵","types":["t07"],"tier":"evolved","stage":2,"epithet":"颱風魂","desc":"住在高山雲海上的小雲獸，身體像一團綿羊雲，捲捲的白毛蓬蓬的。心情好時毛是白色，生氣時會變成灰色，常在夏天午後的天空飄來飄去。","habitat":"高山","eggGroups":["t09"],"ride":null,"sprite":{"body":"citrus","stage":2,"main":"#e7f4f6","sub":"#9fd4e0","accent":"#d7e27a","belly":"#f4efe4","eye":"normal","gear":["frost"]},"placeholder":false,"babyId":22,"implemented":true,"batch":1,"base":{"hp":56,"patk":36,"pdef":44,"satk":68,"sdef":58,"spe":68},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"s23m1"},{"level":1,"move":"s23m2"},{"level":7,"move":"s23m3"},{"level":14,"move":"s23m4"},{"level":20,"move":"s23m5"},{"level":30,"move":"s23m6"},{"level":40,"move":"s23m7"}],"evolvesTo":24,"evolveLevel":20,"present":{"art":{"kind":"image","url":"./assets/sprites/023.png"}}},{"id":24,"name":"颱風寶","types":["t07","t04"],"tier":"phantom","stage":3,"epithet":"颱風魂","desc":"雲朵朵長大後化成的風暴雲獸，鬃毛捲成巨大的颱風漩渦，額頭中央有清楚的風眼紋路，鬃毛外圍閃著雷光。牠奔跑過的海邊，浪會變得特別高。","habitat":"高山","eggGroups":["t11"],"ride":null,"sprite":{"body":"umbrella","stage":1,"main":"#c44848","sub":"#f4efe4","accent":"#2b2e36","belly":"#f4efe4","eye":"sleepy"},"placeholder":false,"babyId":24,"implemented":true,"batch":1,"base":{"hp":77,"patk":55,"pdef":62,"satk":104,"sdef":88,"spe":102},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s24m1"},{"level":1,"move":"s24m2"},{"level":7,"move":"s24m3"},{"level":14,"move":"s24m4"},{"level":20,"move":"s24m5"},{"level":30,"move":"s24m6"},{"level":40,"move":"s24m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/024.png"}}},{"id":25,"name":"霜刺蝟","types":["t09","t17"],"tier":"youth","stage":1,"epithet":"豎耳警戒","desc":"住在高山寒冷處的小刺蝟，背上的刺覆著薄冰。遇到危險會縮成一團滾走，但保護同伴時很勇敢。","habitat":"高山","eggGroups":["t03"],"ride":{"kind":"water","speed":1.6},"sprite":{"body":"slime","stage":1,"main":"#d7b48a","sub":"#f7f4ef","accent":"#3d2a24","belly":"#f4efe4","eye":"big","gear":["pearl","straw"]},"placeholder":false,"babyId":25,"implemented":true,"batch":1,"base":{"hp":66,"patk":62,"pdef":56,"satk":32,"sdef":48,"spe":56},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"s25m1"},{"level":1,"move":"s25m2"},{"level":7,"move":"s25m3"},{"level":14,"move":"s25m4"},{"level":20,"move":"s25m5"},{"level":30,"move":"s25m6"},{"level":40,"move":"s25m7"}],"present":{"art":{"kind":"image","url":"./assets/sprites/025.png"}}},{"id":26,"name":"青芽小鹿","types":["t02"],"tier":"youth","stage":1,"evolvesTo":27,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":26,"batch":2,"base":{"hp":54,"patk":24,"pdef":28,"satk":16,"sdef":22,"spe":14},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/026.png"}}},{"id":27,"name":"苔茸鹿","types":["t02"],"tier":"evolved","stage":2,"evolvesTo":28,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":26,"batch":2,"base":{"hp":64,"patk":28,"pdef":33,"satk":19,"sdef":26,"spe":17},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/027.png"}}},{"id":28,"name":"翠冠鹿王","types":["t02","t12"],"tier":"special_evo","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":26,"batch":2,"base":{"hp":73,"patk":33,"pdef":38,"satk":22,"sdef":30,"spe":19},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/028.png"}}},{"id":29,"name":"圓圓豚","types":["t05"],"tier":"youth","stage":1,"evolvesTo":30,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":29,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/029.png"}}},{"id":30,"name":"泥甲豚","types":["t05","t06"],"tier":"special_final","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":29,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/030.png"}}},{"id":31,"name":"豐年豚將","types":["t05","t06"],"tier":"youth","stage":1,"evolvesTo":32,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":31,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/031.png"}}},{"id":32,"name":"咩咩小羊","types":["t07"],"tier":"evolved","stage":2,"evolvesTo":33,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":31,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/032.png"}}},{"id":33,"name":"雲毛羊","types":["t07"],"tier":"special_demigod","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":31,"batch":2,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/033.png"}}},{"id":34,"name":"雷角羊王","types":["t07","t04"],"tier":"youth","stage":1,"evolvesTo":35,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":34,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/034.png"}}},{"id":35,"name":"河畔獺","types":["t03"],"tier":"god1","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":34,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/035.png"}}},{"id":36,"name":"浪游獺","types":["t03","t13"],"tier":"youth","stage":1,"evolvesTo":37,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":36,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/036.png"}}},{"id":37,"name":"星雲凍仔","types":["t11","t15"],"tier":"evolved","stage":2,"evolvesTo":38,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":36,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/037.png"}}},{"id":38,"name":"霓虹星狐","types":["t11","t07"],"tier":"super_forbidden","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":36,"batch":2,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/038.png"}}},{"id":39,"name":"環星幻狐","types":["t11","t07"],"tier":"youth","stage":1,"evolvesTo":40,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":39,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/039.png"}}},{"id":40,"name":"莓霜糰獸","types":["t09","t12"],"tier":"evolved","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":39,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/040.png"}}},{"id":41,"name":"莓果聖代獸","types":["t09","t12"],"tier":"youth","stage":1,"evolvesTo":42,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":41,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/041.png"}}},{"id":42,"name":"琥紋小蟲","types":["t06","t08"],"tier":"evolved","stage":2,"evolvesTo":43,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":41,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/042.png"}}},{"id":43,"name":"琥甲菊石","types":["t06","t08"],"tier":"special_final","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":41,"batch":2,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/043.png"}}},{"id":44,"name":"琥冠古獸","types":["t06","t05"],"tier":"youth","stage":1,"evolvesTo":45,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":44,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/044.png"}}},{"id":45,"name":"銅輪小獾","types":["t10","t14"],"tier":"demigod","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":44,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/045.png"}}},{"id":46,"name":"汽銅獾王","types":["t10","t14"],"tier":"youth","stage":1,"evolvesTo":47,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":46,"batch":2,"base":{"hp":50,"patk":20,"pdef":26,"satk":18,"sdef":24,"spe":18},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/046.png"}}},{"id":47,"name":"摺紙小狐","types":["t07","t14"],"tier":"evolved","stage":2,"evolvesTo":48,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":46,"batch":2,"base":{"hp":59,"patk":24,"pdef":31,"satk":21,"sdef":28,"spe":21},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/047.png"}}},{"id":48,"name":"千摺靈狐","types":["t07","t14"],"tier":"god1","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":46,"batch":2,"base":{"hp":68,"patk":27,"pdef":35,"satk":24,"sdef":33,"spe":24},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/048.png"}}},{"id":49,"name":"螢菇小螈","types":["t02","t15"],"tier":"youth","stage":1,"evolvesTo":50,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":49,"batch":2,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/049.png"}}},{"id":50,"name":"菌光古螈","types":["t02","t03"],"tier":"god2","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":49,"batch":2,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/050.png"}}},{"id":51,"name":"彩塊小角龍","types":["t14"],"tier":"youth","stage":1,"evolvesTo":52,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":51,"batch":3,"base":{"hp":42,"patk":22,"pdef":16,"satk":20,"sdef":16,"spe":30},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/051.png"}}},{"id":52,"name":"彩甲積木龍王","types":["t14","t10"],"tier":"evolved","stage":2,"evolvesTo":53,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":51,"batch":3,"base":{"hp":50,"patk":26,"pdef":19,"satk":24,"sdef":19,"spe":35},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/052.png"}}},{"id":53,"name":"琉羽幼鷲","types":["t07"],"tier":"evolved","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":51,"batch":3,"base":{"hp":57,"patk":30,"pdef":22,"satk":27,"sdef":22,"spe":41},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/053.png"}}},{"id":54,"name":"嵐晶獅鷲","types":["t07","t04"],"tier":"youth","stage":1,"evolvesTo":55,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":54,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/054.png"}}},{"id":55,"name":"曜嵐獅鷲王","types":["t07","t04"],"tier":"final","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":54,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/055.png"}}},{"id":56,"name":"星瀾霓豚","types":["t03","t19"],"tier":"youth","stage":1,"evolvesTo":57,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":56,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/056.png"}}},{"id":57,"name":"琥鰭幼龍","types":["t03","t06"],"tier":"evolved","stage":2,"evolvesTo":58,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":56,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/057.png"}}},{"id":58,"name":"琉珀頸龍","types":["t03","t06"],"tier":"demigod","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":56,"batch":3,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/058.png"}}},{"id":59,"name":"蒼海珀古龍","types":["t03","t06"],"tier":"youth","stage":1,"evolvesTo":60,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":59,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/059.png"}}},{"id":60,"name":"螢傘小鰩","types":["t03"],"tier":"small_god","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":59,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/060.png"}}},{"id":61,"name":"菌輝幻鰩","types":["t03","t15"],"tier":"youth","stage":1,"evolvesTo":62,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":61,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/061.png"}}},{"id":62,"name":"幽海菌鰩后","types":["t03","t15"],"tier":"evolved","stage":2,"evolvesTo":63,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":61,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/062.png"}}},{"id":63,"name":"奶泡小駝","types":["t12"],"tier":"god2","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":61,"batch":3,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/063.png"}}},{"id":64,"name":"焦糖珍奶駝","types":["t12","t05"],"tier":"youth","stage":1,"evolvesTo":65,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":64,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/064.png"}}},{"id":65,"name":"鎏輪小鴞","types":["t10","t19"],"tier":"youth","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":64,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/065.png"}}},{"id":66,"name":"辰儀金鴞王","types":["t10","t19"],"tier":"youth","stage":1,"evolvesTo":67,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":66,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/066.png"}}},{"id":67,"name":"彩摺小燕","types":["t07","t14"],"tier":"evolved","stage":2,"evolvesTo":68,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":66,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/067.png"}}},{"id":68,"name":"凌空箏燕王","types":["t07","t18"],"tier":"final","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":66,"batch":3,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/068.png"}}},{"id":69,"name":"星稜小變龍","types":["t11","t16"],"tier":"youth","stage":1,"evolvesTo":70,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":69,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/069.png"}}},{"id":70,"name":"霓星幻變龍","types":["t11","t16"],"tier":"phantom","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":69,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/070.png"}}},{"id":71,"name":"霜晶幼龍","types":["t09"],"tier":"youth","stage":1,"evolvesTo":72,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":71,"batch":3,"base":{"hp":52,"patk":18,"pdef":22,"satk":22,"sdef":24,"spe":20},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/071.png"}}},{"id":72,"name":"琉霜甲龍","types":["t09","t10"],"tier":"evolved","stage":2,"evolvesTo":73,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":71,"batch":3,"base":{"hp":61,"patk":21,"pdef":26,"satk":26,"sdef":28,"spe":24},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/072.png"}}},{"id":73,"name":"極光霜晶龍","types":["t09","t10"],"tier":"small_god","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":71,"batch":3,"base":{"hp":71,"patk":24,"pdef":30,"satk":30,"sdef":33,"spe":27},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/073.png"}}},{"id":74,"name":"熔晶穿山王","types":["t06","t01"],"tier":"youth","stage":1,"evolvesTo":75,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":74,"batch":3,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/074.png"}}},{"id":75,"name":"蒼星翠麟","types":["t24","t02"],"tier":"forbidden","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":74,"batch":3,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/075.png"}}},{"id":76,"name":"蕨斑小螈","types":["t16"],"tier":"youth","stage":1,"evolvesTo":77,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":76,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/076.png"}}},{"id":77,"name":"紫蕨晶螈","types":["t16"],"tier":"evolved","stage":2,"evolvesTo":78,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":76,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/077.png"}}},{"id":78,"name":"紫晶蕨王","types":["t16","t17"],"tier":"youth","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":76,"batch":4,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/078.png"}}},{"id":79,"name":"玄角小仙","types":["t04"],"tier":"youth","stage":1,"evolvesTo":80,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":79,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/079.png"}}},{"id":80,"name":"玄雷角仙","types":["t04"],"tier":"special_evo","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":79,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/080.png"}}},{"id":81,"name":"玄嶽雷角王","types":["t04","t07"],"tier":"youth","stage":1,"evolvesTo":82,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":81,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/081.png"}}},{"id":82,"name":"月鏡仔","types":["t19"],"tier":"evolved","stage":2,"evolvesTo":83,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":81,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/082.png"}}},{"id":83,"name":"月鏡靈","types":["t19","t15"],"tier":"phantom","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":81,"batch":4,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/083.png"}}},{"id":84,"name":"陶斑小熊","types":["t14"],"tier":"youth","stage":1,"evolvesTo":85,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t15"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":84,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t15_a"},{"level":7,"move":"t15_d"},{"level":13,"move":"t15_b"},{"level":27,"move":"t15_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/084.png"}}},{"id":85,"name":"磐陶巨熊","types":["t14","t05"],"tier":"special_demigod","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t15"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":84,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t15_a"},{"level":7,"move":"t15_d"},{"level":13,"move":"t15_b"},{"level":27,"move":"t15_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/085.png"}}},{"id":86,"name":"釘殼仔","types":["t10"],"tier":"youth","stage":1,"evolvesTo":87,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":86,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/086.png"}}},{"id":87,"name":"鐵釘殼王","types":["t10","t06"],"tier":"evolved","stage":2,"evolvesTo":88,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":86,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/087.png"}}},{"id":88,"name":"風晶小鼯","types":["t13"],"tier":"forbidden","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":86,"batch":4,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/088.png"}}},{"id":89,"name":"嵐翼龍鼯","types":["t13","t07"],"tier":"youth","stage":1,"evolvesTo":90,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":89,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/089.png"}}},{"id":90,"name":"玄晶岩龜","types":["t06"],"tier":"super_forbidden","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":89,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/090.png"}}},{"id":91,"name":"玄甲霸龜","types":["t06","t05"],"tier":"youth","stage":1,"evolvesTo":92,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":91,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/091.png"}}},{"id":92,"name":"星鼻霧靈","types":["t15"],"tier":"evolved","stage":2,"evolvesTo":93,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":91,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/092.png"}}},{"id":93,"name":"曜尾幻靈","types":["t15","t20"],"tier":"special_evo","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":91,"batch":4,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/093.png"}}},{"id":94,"name":"泡泡小蛙","types":["t03"],"tier":"youth","stage":1,"evolvesTo":95,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":94,"batch":4,"base":{"hp":44,"patk":26,"pdef":18,"satk":24,"sdef":18,"spe":24},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/094.png"}}},{"id":95,"name":"旋紋小貝","types":["t03"],"tier":"special_final","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":94,"batch":4,"base":{"hp":52,"patk":31,"pdef":21,"satk":28,"sdef":21,"spe":28},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/095.png"}}},{"id":96,"name":"葉片小蟲","types":["t08","t02"],"tier":"youth","stage":1,"evolvesTo":97,"evolveLevel":18,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":96,"batch":4,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/096.png"}}},{"id":97,"name":"朝暉雛","types":["t18"],"tier":"evolved","stage":2,"evolvesTo":98,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":96,"batch":4,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/097.png"}}},{"id":98,"name":"綿雲兔","types":["t24"],"tier":"special_demigod","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":96,"batch":4,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/098.png"}}},{"id":99,"name":"礁殼巨龜","types":["t03","t06"],"tier":"youth","stage":1,"evolvesTo":100,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":99,"batch":4,"base":{"hp":54,"patk":24,"pdef":28,"satk":16,"sdef":22,"spe":14},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/099.png"}}},{"id":100,"name":"燼岩守","types":["t01","t06"],"tier":"god1","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":99,"batch":4,"base":{"hp":64,"patk":28,"pdef":33,"satk":19,"sdef":26,"spe":17},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/100.png"}}},{"id":101,"name":"星泡小章","types":["t03","t11"],"tier":"youth","stage":1,"evolvesTo":102,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":101,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/101.png"}}},{"id":102,"name":"霓環星章","types":["t03","t11"],"tier":"evolved","stage":2,"evolvesTo":103,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":101,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/102.png"}}},{"id":103,"name":"穹瀾星章王","types":["t03","t11"],"tier":"super_forbidden","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":101,"batch":5,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/103.png"}}},{"id":104,"name":"刺棘幼虎","types":["t01","t22"],"tier":"youth","stage":1,"evolvesTo":105,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":104,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/104.png"}}},{"id":105,"name":"焰鱗山貓","types":["t01","t22"],"tier":"evolved","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":104,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/105.png"}}},{"id":106,"name":"熾冠石虎","types":["t01","t22"],"tier":"youth","stage":1,"evolvesTo":107,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":106,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/106.png"}}},{"id":107,"name":"琥殼小甲龍","types":["t06"],"tier":"evolved","stage":2,"evolvesTo":108,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":106,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/107.png"}}},{"id":108,"name":"珀甲棘龍","types":["t06","t05"],"tier":"special_final","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":106,"batch":5,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/108.png"}}},{"id":109,"name":"古珀重甲龍","types":["t06","t05"],"tier":"youth","stage":1,"evolvesTo":110,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":109,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/109.png"}}},{"id":110,"name":"鐵翼小蝠","types":["t11","t21"],"tier":"demigod","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":109,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/110.png"}}},{"id":111,"name":"磁音夜蝠","types":["t11","t21"],"tier":"youth","stage":1,"evolvesTo":112,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":111,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/111.png"}}},{"id":112,"name":"黯鐵翼王","types":["t11","t21"],"tier":"evolved","stage":2,"evolvesTo":113,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":111,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/112.png"}}},{"id":113,"name":"螢菌海兔","types":["t02","t03"],"tier":"god1","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":111,"batch":5,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/113.png"}}},{"id":114,"name":"琉菇海靈","types":["t02","t03"],"tier":"youth","stage":1,"evolvesTo":115,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":114,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/114.png"}}},{"id":115,"name":"幽林菌海后","types":["t02","t03"],"tier":"god2","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":114,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/115.png"}}},{"id":116,"name":"芒雪小海牛","types":["t03","t09"],"tier":"youth","stage":1,"evolvesTo":117,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":116,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/116.png"}}},{"id":117,"name":"盛夏芒冰牛","types":["t03","t09"],"tier":"evolved","stage":2,"evolvesTo":118,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":116,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/117.png"}}},{"id":118,"name":"鬆餅慢懶獸","types":["t02","t12"],"tier":"evolved","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":116,"batch":5,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/118.png"}}},{"id":119,"name":"鎏輪幼豹","types":["t10","t04"],"tier":"youth","stage":1,"evolvesTo":120,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":119,"batch":5,"base":{"hp":50,"patk":20,"pdef":26,"satk":18,"sdef":24,"spe":18},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/119.png"}}},{"id":120,"name":"辰金疾豹王","types":["t10","t04"],"tier":"final","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":119,"batch":5,"base":{"hp":59,"patk":24,"pdef":31,"satk":21,"sdef":28,"spe":21},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/120.png"}}},{"id":121,"name":"寶輪蜂鳥","types":["t10","t07"],"tier":"youth","stage":1,"evolvesTo":122,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":121,"batch":5,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/121.png"}}},{"id":122,"name":"摺紙小河馬","types":["t03","t14"],"tier":"evolved","stage":2,"evolvesTo":123,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":121,"batch":5,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/122.png"}}},{"id":123,"name":"彩摺巨河馬","types":["t03","t10"],"tier":"demigod","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":121,"batch":5,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/123.png"}}},{"id":124,"name":"雷核晶鱷","types":["t04","t03"],"tier":"youth","stage":1,"evolvesTo":125,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":124,"batch":5,"base":{"hp":42,"patk":22,"pdef":16,"satk":20,"sdef":16,"spe":30},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/124.png"}}},{"id":125,"name":"穹夢玄貘","types":["t19","t06"],"tier":"small_god","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":124,"batch":5,"base":{"hp":50,"patk":26,"pdef":19,"satk":24,"sdef":19,"spe":35},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/125.png"}}},{"id":126,"name":"砂尾小貂","types":["t14"],"tier":"youth","stage":1,"evolvesTo":127,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":126,"batch":6,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/126.png"}}},{"id":127,"name":"砂甲貂王","types":["t14","t05"],"tier":"evolved","stage":2,"evolvesTo":128,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":126,"batch":6,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/127.png"}}},{"id":128,"name":"絨耳晶龍","types":["t22"],"tier":"god2","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":126,"batch":6,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/128.png"}}},{"id":129,"name":"浮帆棘龍","types":["t22","t06"],"tier":"youth","stage":1,"evolvesTo":130,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":129,"batch":6,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/129.png"}}},{"id":130,"name":"星冠霸棘","types":["t22","t06"],"tier":"youth","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":129,"batch":6,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/130.png"}}},{"id":131,"name":"電核絨龍","types":["t10"],"tier":"youth","stage":1,"evolvesTo":132,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t15"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":131,"batch":6,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t15_a"},{"level":7,"move":"t15_d"},{"level":13,"move":"t15_b"},{"level":27,"move":"t15_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/131.png"}}},{"id":132,"name":"晶輪電龍","types":["t10","t04"],"tier":"evolved","stage":2,"evolvesTo":133,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t15"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":131,"batch":6,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t15_a"},{"level":7,"move":"t15_d"},{"level":13,"move":"t15_b"},{"level":27,"move":"t15_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/132.png"}}},{"id":133,"name":"光輪鋼龍","types":["t10","t04"],"tier":"final","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t15"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":131,"batch":6,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t15_a"},{"level":7,"move":"t15_d"},{"level":13,"move":"t15_b"},{"level":27,"move":"t15_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/133.png"}}},{"id":134,"name":"星環白崽","types":["t04"],"tier":"youth","stage":1,"evolvesTo":135,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":134,"batch":6,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/134.png"}}},{"id":135,"name":"磁翼晶虎","types":["t04","t21"],"tier":"phantom","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":134,"batch":6,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/135.png"}}},{"id":136,"name":"星軌白皇","types":["t04","t21"],"tier":"youth","stage":1,"evolvesTo":137,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":136,"batch":6,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/136.png"}}},{"id":137,"name":"星糖雲精","types":["t12"],"tier":"evolved","stage":2,"evolvesTo":138,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":136,"batch":6,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/137.png"}}},{"id":138,"name":"稜鏡糖靈","types":["t12","t19"],"tier":"small_god","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":136,"batch":6,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/138.png"}}},{"id":139,"name":"萬華星后","types":["t12","t19"],"tier":"youth","stage":1,"evolvesTo":140,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":139,"batch":6,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/139.png"}}},{"id":140,"name":"雲紙幼翼","types":["t07"],"tier":"forbidden","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":139,"batch":6,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/140.png"}}},{"id":141,"name":"星翼金龍","types":["t07","t23"],"tier":"youth","stage":1,"evolvesTo":142,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":141,"batch":6,"base":{"hp":44,"patk":26,"pdef":18,"satk":24,"sdef":18,"spe":24},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/141.png"}}},{"id":142,"name":"星環帶魚","types":["t17"],"tier":"evolved","stage":2,"evolvesTo":143,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":141,"batch":6,"base":{"hp":52,"patk":31,"pdef":21,"satk":28,"sdef":21,"spe":28},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/142.png"}}},{"id":143,"name":"星淵皇帶","types":["t17","t03"],"tier":"youth","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":141,"batch":6,"base":{"hp":60,"patk":35,"pdef":24,"satk":33,"sdef":24,"spe":33},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/143.png"}}},{"id":144,"name":"雲舟小象","types":["t09"],"tier":"youth","stage":1,"evolvesTo":145,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":144,"batch":6,"base":{"hp":52,"patk":18,"pdef":22,"satk":22,"sdef":24,"spe":20},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/144.png"}}},{"id":145,"name":"冰舟巨象","types":["t09","t05"],"tier":"special_evo","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":144,"batch":6,"base":{"hp":61,"patk":21,"pdef":26,"satk":26,"sdef":28,"spe":24},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/145.png"}}},{"id":146,"name":"琉羽炎雛","types":["t18"],"tier":"youth","stage":1,"evolvesTo":147,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":146,"batch":6,"base":{"hp":54,"patk":24,"pdef":28,"satk":16,"sdef":22,"spe":14},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/146.png"}}},{"id":147,"name":"六翼炎鳳","types":["t18","t01"],"tier":"evolved","stage":2,"evolvesTo":148,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":146,"batch":6,"base":{"hp":64,"patk":28,"pdef":33,"satk":19,"sdef":26,"spe":17},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/147.png"}}},{"id":148,"name":"石輪古魚","types":["t06","t03"],"tier":"phantom","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":146,"batch":6,"base":{"hp":73,"patk":33,"pdef":38,"satk":22,"sdef":30,"spe":19},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/148.png"}}},{"id":149,"name":"星輪果衛","types":["t02","t21"],"tier":"youth","stage":1,"evolvesTo":150,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":149,"batch":6,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/149.png"}}},{"id":150,"name":"星軌翠龍","types":["t15","t03"],"tier":"special_demigod","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":149,"batch":6,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/150.png"}}},{"id":151,"name":"櫻蝶小狐","types":["t12"],"tier":"youth","stage":1,"evolvesTo":152,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":151,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/151.png"}}},{"id":152,"name":"彩羽蝶鹿","types":["t12","t07"],"tier":"evolved","stage":2,"evolvesTo":153,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":151,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/152.png"}}},{"id":153,"name":"琉翼蝶后","types":["t12","t07"],"tier":"forbidden","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":151,"batch":7,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/153.png"}}},{"id":154,"name":"熔爐火崽","types":["t01"],"tier":"youth","stage":1,"evolvesTo":155,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":154,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/154.png"}}},{"id":155,"name":"熾甲猛龍","types":["t01","t10"],"tier":"super_forbidden","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":154,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/155.png"}}},{"id":156,"name":"熔皇霸龍","types":["t01","t10"],"tier":"youth","stage":1,"evolvesTo":157,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":156,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/156.png"}}},{"id":157,"name":"星羽幼翼","types":["t04"],"tier":"evolved","stage":2,"evolvesTo":158,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":156,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/157.png"}}},{"id":158,"name":"疾電翼龍","types":["t04","t07"],"tier":"special_evo","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":156,"batch":7,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/158.png"}}},{"id":159,"name":"蒼穹雷翼","types":["t04","t07"],"tier":"youth","stage":1,"evolvesTo":160,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":159,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/159.png"}}},{"id":160,"name":"星斑幻魚","types":["t03"],"tier":"special_final","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":159,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/160.png"}}},{"id":161,"name":"珠甲晶鯨","types":["t03","t19"],"tier":"youth","stage":1,"evolvesTo":162,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":161,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/161.png"}}},{"id":162,"name":"淵星古鯨","types":["t03","t19"],"tier":"evolved","stage":2,"evolvesTo":163,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":161,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/162.png"}}},{"id":163,"name":"苔晶小犀","types":["t05"],"tier":"special_demigod","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":161,"batch":7,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/163.png"}}},{"id":164,"name":"翠角巨犀","types":["t05","t02"],"tier":"youth","stage":1,"evolvesTo":165,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":164,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/164.png"}}},{"id":165,"name":"霜芽小駒","types":["t09"],"tier":"god1","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":164,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/165.png"}}},{"id":166,"name":"晨星天馬","types":["t09","t18"],"tier":"youth","stage":1,"evolvesTo":167,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":166,"batch":7,"base":{"hp":50,"patk":20,"pdef":26,"satk":18,"sdef":24,"spe":18},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/166.png"}}},{"id":167,"name":"琉罩水母","types":["t20"],"tier":"evolved","stage":2,"evolvesTo":168,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":166,"batch":7,"base":{"hp":59,"patk":24,"pdef":31,"satk":21,"sdef":28,"spe":21},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/167.png"}}},{"id":168,"name":"星裙幻母","types":["t20","t17"],"tier":"super_forbidden","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":166,"batch":7,"base":{"hp":68,"patk":27,"pdef":35,"satk":24,"sdef":33,"spe":24},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/168.png"}}},{"id":169,"name":"赤螯小蝦","types":["t22"],"tier":"youth","stage":1,"evolvesTo":170,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":169,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/169.png"}}},{"id":170,"name":"珊甲霸蝦","types":["t22","t03"],"tier":"evolved","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":169,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/170.png"}}},{"id":171,"name":"櫻蘭靈狐","types":["t02","t12"],"tier":"youth","stage":1,"evolvesTo":172,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":171,"batch":7,"base":{"hp":42,"patk":22,"pdef":16,"satk":20,"sdef":16,"spe":30},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/171.png"}}},{"id":172,"name":"黑曜牙獅","types":["t10","t06"],"tier":"evolved","stage":2,"evolvesTo":173,"evolveLevel":38,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":171,"batch":7,"base":{"hp":50,"patk":26,"pdef":19,"satk":24,"sdef":19,"spe":35},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/172.png"}}},{"id":173,"name":"日輪金雀","types":["t13","t18"],"tier":"special_final","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":171,"batch":7,"base":{"hp":57,"patk":30,"pdef":22,"satk":27,"sdef":22,"spe":41},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/173.png"}}},{"id":174,"name":"雙暈月貓","types":["t24","t15"],"tier":"youth","stage":1,"evolvesTo":175,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":174,"batch":7,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/174.png"}}},{"id":175,"name":"玄溟鎮海龜","types":["t03","t06"],"tier":"demigod","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":174,"batch":7,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/175.png"}}},{"id":176,"name":"星頸幼獸","types":["t18"],"tier":"youth","stage":1,"evolvesTo":177,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":176,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/176.png"}}},{"id":177,"name":"曜稜長頸獸","types":["t18","t10"],"tier":"evolved","stage":2,"evolvesTo":178,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":176,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/177.png"}}},{"id":178,"name":"穹光星頸皇","types":["t18","t10"],"tier":"god1","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":176,"batch":8,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/178.png"}}},{"id":179,"name":"星螺寄居蟹","types":["t11","t06"],"tier":"youth","stage":1,"evolvesTo":180,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":179,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/179.png"}}},{"id":180,"name":"霓殼星居蟹","types":["t11","t06"],"tier":"god2","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":179,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/180.png"}}},{"id":181,"name":"穹環星殼蟹","types":["t11","t06"],"tier":"youth","stage":1,"evolvesTo":182,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":181,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/181.png"}}},{"id":182,"name":"琥板小脊龍","types":["t05","t06"],"tier":"evolved","stage":2,"evolvesTo":183,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":181,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/182.png"}}},{"id":183,"name":"珀稜脊板龍","types":["t05","t06"],"tier":"evolved","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t17"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":181,"batch":8,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t17_a"},{"level":7,"move":"t17_d"},{"level":13,"move":"t17_b"},{"level":27,"move":"t17_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/183.png"}}},{"id":184,"name":"古珀巨脊龍","types":["t05","t06"],"tier":"youth","stage":1,"evolvesTo":185,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":184,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/184.png"}}},{"id":185,"name":"螢菇小燈魚","types":["t03","t15"],"tier":"final","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":184,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/185.png"}}},{"id":186,"name":"菌燈幻海魚","types":["t03","t15"],"tier":"youth","stage":1,"evolvesTo":187,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":186,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/186.png"}}},{"id":187,"name":"幽淵菌燈王","types":["t03","t15"],"tier":"evolved","stage":2,"evolvesTo":188,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":186,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/187.png"}}},{"id":188,"name":"霜晶小海豹","types":["t03","t09"],"tier":"demigod","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":186,"batch":8,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/188.png"}}},{"id":189,"name":"極光冰雕豹","types":["t03","t09"],"tier":"youth","stage":1,"evolvesTo":190,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":189,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/189.png"}}},{"id":190,"name":"墨韻雲袋熊","types":["t14","t15"],"tier":"small_god","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":189,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/190.png"}}},{"id":191,"name":"鎏角小岩羊","types":["t10","t06"],"tier":"youth","stage":1,"evolvesTo":192,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":191,"batch":8,"base":{"hp":52,"patk":18,"pdef":22,"satk":22,"sdef":24,"spe":20},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/191.png"}}},{"id":192,"name":"辰輪金角羊","types":["t10","t06"],"tier":"evolved","stage":2,"evolvesTo":193,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":191,"batch":8,"base":{"hp":61,"patk":21,"pdef":26,"satk":26,"sdef":28,"spe":24},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/192.png"}}},{"id":193,"name":"寶軸晶蜻蜓","types":["t10","t08"],"tier":"god2","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":191,"batch":8,"base":{"hp":71,"patk":24,"pdef":30,"satk":30,"sdef":33,"spe":27},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/193.png"}}},{"id":194,"name":"彩木小駱駝","types":["t14","t05"],"tier":"youth","stage":1,"evolvesTo":195,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":194,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/194.png"}}},{"id":195,"name":"磁塊駝舟王","types":["t14","t10"],"tier":"youth","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":194,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/195.png"}}},{"id":196,"name":"焰晶幼飛龍","types":["t01","t07"],"tier":"youth","stage":1,"evolvesTo":197,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":196,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/196.png"}}},{"id":197,"name":"緋翼晶飛龍","types":["t01","t07"],"tier":"evolved","stage":2,"evolvesTo":198,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":196,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/197.png"}}},{"id":198,"name":"熾穹琉璃龍","types":["t01","t07"],"tier":"final","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":196,"batch":8,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/198.png"}}},{"id":199,"name":"熔岩晶巨蜥","types":["t01","t06"],"tier":"youth","stage":1,"evolvesTo":200,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":199,"batch":8,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/199.png"}}},{"id":200,"name":"曜淵翠星蟒","types":["t15","t06"],"tier":"phantom","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":199,"batch":8,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/200.png"}}},{"id":201,"name":"琉璃小守宮","types":["t06"],"tier":"youth","stage":1,"evolvesTo":202,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":201,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/201.png"}}},{"id":202,"name":"彩窗變色蜥","types":["t06"],"tier":"evolved","stage":2,"evolvesTo":203,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":201,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/202.png"}}},{"id":203,"name":"綺晶琉璃皇","types":["t06"],"tier":"small_god","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t13"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":201,"batch":9,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t13_a"},{"level":7,"move":"t13_d"},{"level":13,"move":"t13_b"},{"level":27,"move":"t13_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/203.png"}}},{"id":204,"name":"雷雲小電球","types":["t07"],"tier":"youth","stage":1,"evolvesTo":205,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t15"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":204,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t15_a"},{"level":7,"move":"t15_d"},{"level":13,"move":"t15_b"},{"level":27,"move":"t15_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/204.png"}}},{"id":205,"name":"虹嵐雲精靈","types":["t03"],"tier":"forbidden","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t15"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":204,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t15_a"},{"level":7,"move":"t15_d"},{"level":13,"move":"t15_b"},{"level":27,"move":"t15_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/205.png"}}},{"id":206,"name":"穹雷霓虹君","types":["t07"],"tier":"youth","stage":1,"evolvesTo":207,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":206,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/206.png"}}},{"id":207,"name":"冰雕小雪狐","types":["t09"],"tier":"evolved","stage":2,"evolvesTo":208,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":206,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/207.png"}}},{"id":208,"name":"極光冰棱狐","types":["t09"],"tier":"youth","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t18"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":206,"batch":9,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t18_a"},{"level":7,"move":"t18_d"},{"level":13,"move":"t18_b"},{"level":27,"move":"t18_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/208.png"}}},{"id":209,"name":"冰魄極光狼","types":["t09","t12"],"tier":"youth","stage":1,"evolvesTo":210,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":209,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/209.png"}}},{"id":210,"name":"墨韻小錦鯉","types":["t03","t12"],"tier":"special_evo","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":209,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/210.png"}}},{"id":211,"name":"飛白水墨鯉","types":["t03","t12"],"tier":"youth","stage":1,"evolvesTo":212,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":211,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/211.png"}}},{"id":212,"name":"丹青水墨鶴","types":["t07","t12"],"tier":"evolved","stage":2,"evolvesTo":213,"evolveLevel":40,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":211,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/212.png"}}},{"id":213,"name":"褶箱小音熊","types":["t14","t07"],"tier":"phantom","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":211,"batch":9,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/213.png"}}},{"id":214,"name":"韻風手風熊","types":["t14","t07"],"tier":"youth","stage":1,"evolvesTo":215,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":214,"batch":9,"base":{"hp":44,"patk":26,"pdef":18,"satk":24,"sdef":18,"spe":24},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/214.png"}}},{"id":215,"name":"絲弦小音狸","types":["t02","t19"],"tier":"special_demigod","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":214,"batch":9,"base":{"hp":52,"patk":31,"pdef":21,"satk":28,"sdef":21,"spe":28},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/215.png"}}},{"id":216,"name":"雅韻古箏狸","types":["t02","t19"],"tier":"youth","stage":1,"evolvesTo":217,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":216,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/216.png"}}},{"id":217,"name":"水墨小竹熊","types":["t02","t03"],"tier":"evolved","stage":2,"evolvesTo":218,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":216,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/217.png"}}},{"id":218,"name":"潑墨竹熊王","types":["t02","t03"],"tier":"forbidden","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":216,"batch":9,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/218.png"}}},{"id":219,"name":"琥珀小奇蝦","types":["t03","t06"],"tier":"youth","stage":1,"evolvesTo":220,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":219,"batch":9,"base":{"hp":54,"patk":24,"pdef":28,"satk":16,"sdef":22,"spe":14},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/219.png"}}},{"id":220,"name":"翠晶幼飛龍","types":["t07"],"tier":"super_forbidden","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":219,"batch":9,"base":{"hp":64,"patk":28,"pdef":33,"satk":19,"sdef":26,"spe":17},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/220.png"}}},{"id":221,"name":"嵐電翠晶龍","types":["t07"],"tier":"youth","stage":1,"evolvesTo":222,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":221,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/221.png"}}},{"id":222,"name":"穹嵐電晶龍","types":["t07"],"tier":"evolved","stage":2,"evolvesTo":223,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":221,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/222.png"}}},{"id":223,"name":"琉金星海龜","types":["t03","t06"],"tier":"special_evo","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":221,"batch":9,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/223.png"}}},{"id":224,"name":"穹海琉星龜","types":["t03","t06"],"tier":"youth","stage":1,"evolvesTo":225,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":224,"batch":9,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/224.png"}}},{"id":225,"name":"淵瀾彩晶皇","types":["t03"],"tier":"special_final","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":224,"batch":9,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/225.png"}}},{"id":226,"name":"彩璃小圓貝","types":["t03"],"tier":"youth","stage":1,"evolvesTo":227,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":226,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/226.png"}}},{"id":227,"name":"綺光琉璃螺","types":["t03"],"tier":"evolved","stage":2,"evolvesTo":228,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":226,"batch":10,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/227.png"}}},{"id":228,"name":"彩窗琉璃蝶","types":["t08"],"tier":"special_demigod","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t14"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":226,"batch":10,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t14_a"},{"level":7,"move":"t14_d"},{"level":13,"move":"t14_b"},{"level":27,"move":"t14_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/228.png"}}},{"id":229,"name":"晨霧小露靈","types":["t03","t07"],"tier":"youth","stage":1,"evolvesTo":230,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":229,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/229.png"}}},{"id":230,"name":"旋風小渦靈","types":["t07","t09"],"tier":"god1","stage":2,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t16"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":229,"batch":10,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t16_a"},{"level":7,"move":"t16_d"},{"level":13,"move":"t16_b"},{"level":27,"move":"t16_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/230.png"}}},{"id":231,"name":"嵐霜龍捲君","types":["t07","t09"],"tier":"youth","stage":1,"evolvesTo":232,"evolveLevel":20,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":231,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/231.png"}}},{"id":232,"name":"冰花小雪鹿","types":["t09","t02"],"tier":"evolved","stage":2,"evolvesTo":233,"evolveLevel":42,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":2,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":231,"batch":10,"base":{"hp":57,"patk":26,"pdef":24,"satk":26,"sdef":24,"spe":26},"catchRate":28,"baseExp":48,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/232.png"}}},{"id":233,"name":"翠光冰雕鹿","types":["t09","t02"],"tier":"super_forbidden","stage":3,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t19"],"ride":null,"sprite":{"body":"generic","stage":3,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":231,"batch":10,"base":{"hp":65,"patk":30,"pdef":27,"satk":30,"sdef":27,"spe":30},"catchRate":28,"baseExp":56,"learnset":[{"level":1,"move":"t19_a"},{"level":7,"move":"t19_d"},{"level":13,"move":"t19_b"},{"level":27,"move":"t19_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/233.png"}}},{"id":234,"name":"極穹冰花鹿","types":["t09","t12"],"tier":"youth","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t20"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":234,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t20_a"},{"level":7,"move":"t20_d"},{"level":13,"move":"t20_b"},{"level":27,"move":"t20_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/234.png"}}},{"id":235,"name":"墨點小山貓","types":["t11","t14"],"tier":"evolved","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t21"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":235,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t21_a"},{"level":7,"move":"t21_d"},{"level":13,"move":"t21_b"},{"level":27,"move":"t21_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/235.png"}}},{"id":236,"name":"潑墨雲步貓","types":["t11","t07"],"tier":"special_evo","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t22"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":236,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t22_a"},{"level":7,"move":"t22_d"},{"level":13,"move":"t22_b"},{"level":27,"move":"t22_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/236.png"}}},{"id":237,"name":"墨韻玄影豹","types":["t11","t07"],"tier":"final","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t23"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":237,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t23_a"},{"level":7,"move":"t23_d"},{"level":13,"move":"t23_b"},{"level":27,"move":"t23_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/237.png"}}},{"id":238,"name":"晨霞小雲獅","types":["t24"],"tier":"special_final","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t24"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":238,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t24_a"},{"level":7,"move":"t24_d"},{"level":13,"move":"t24_b"},{"level":27,"move":"t24_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/238.png"}}},{"id":239,"name":"曦陽霓雲獅","types":["t01"],"tier":"phantom","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t01"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":239,"batch":10,"base":{"hp":44,"patk":26,"pdef":18,"satk":24,"sdef":18,"spe":24},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t01_a"},{"level":7,"move":"t01_d"},{"level":13,"move":"t01_b"},{"level":27,"move":"t01_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/239.png"}}},{"id":240,"name":"墨浪小水獺","types":["t02"],"tier":"demigod","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t02"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":240,"batch":10,"base":{"hp":50,"patk":20,"pdef":26,"satk":18,"sdef":24,"spe":18},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t02_a"},{"level":7,"move":"t02_d"},{"level":13,"move":"t02_b"},{"level":27,"move":"t02_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/240.png"}}},{"id":241,"name":"飛白水墨獺","types":["t03"],"tier":"special_demigod","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t03"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":241,"batch":10,"base":{"hp":52,"patk":18,"pdef":22,"satk":22,"sdef":24,"spe":20},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t03_a"},{"level":7,"move":"t03_d"},{"level":13,"move":"t03_b"},{"level":27,"move":"t03_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/241.png"}}},{"id":242,"name":"冰雕小白熊","types":["t09"],"tier":"small_god","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t04"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":242,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t04_a"},{"level":7,"move":"t04_d"},{"level":13,"move":"t04_b"},{"level":27,"move":"t04_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/242.png"}}},{"id":243,"name":"極光冰晶熊王","types":["t09"],"tier":"god1","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t05"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":243,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t05_a"},{"level":7,"move":"t05_d"},{"level":13,"move":"t05_b"},{"level":27,"move":"t05_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/243.png"}}},{"id":244,"name":"辰針金羚王","types":["t10","t07"],"tier":"forbidden","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t06"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":244,"batch":10,"base":{"hp":54,"patk":24,"pdef":28,"satk":16,"sdef":22,"spe":14},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t06_a"},{"level":7,"move":"t06_d"},{"level":13,"move":"t06_b"},{"level":27,"move":"t06_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/244.png"}}},{"id":245,"name":"晨星幼飛龍","types":["t07","t12"],"tier":"god2","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t07"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":245,"batch":10,"base":{"hp":42,"patk":22,"pdef":16,"satk":20,"sdef":16,"spe":30},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t07_a"},{"level":7,"move":"t07_d"},{"level":13,"move":"t07_b"},{"level":27,"move":"t07_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/245.png"}}},{"id":246,"name":"曜羽晶飛龍","types":["t07","t12"],"tier":"super_forbidden","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t08"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":246,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t08_a"},{"level":7,"move":"t08_d"},{"level":13,"move":"t08_b"},{"level":27,"move":"t08_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/246.png"}}},{"id":247,"name":"晨曦星穹龍","types":["t07","t12"],"tier":"youth","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t09"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":247,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t09_a"},{"level":7,"move":"t09_d"},{"level":13,"move":"t09_b"},{"level":27,"move":"t09_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/247.png"}}},{"id":248,"name":"螢礁珊瑚蟹","types":["t03","t02"],"tier":"evolved","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t10"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":248,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t10_a"},{"level":7,"move":"t10_d"},{"level":13,"move":"t10_b"},{"level":27,"move":"t10_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/248.png"}}},{"id":249,"name":"曜紫晶皇蠍","types":["t16","t10"],"tier":"special_evo","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t11"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":249,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t11_a"},{"level":7,"move":"t11_d"},{"level":13,"move":"t11_b"},{"level":27,"move":"t11_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/249.png"}}},{"id":250,"name":"伴途墨星皇","types":["t24","t12"],"tier":"final","stage":1,"epithet":"尚未繪製的夥伴","desc":"資料先占著位子，之後會整批換上。","habitat":"未開放","eggGroups":["t12"],"ride":null,"sprite":{"body":"generic","stage":1,"main":"#9aa7b5","sub":"#f4efe4","accent":"#5c6b73","belly":"#f4efe4","eye":"normal"},"implemented":false,"placeholder":true,"babyId":250,"batch":10,"base":{"hp":48,"patk":22,"pdef":20,"satk":22,"sdef":20,"spe":22},"catchRate":52,"baseExp":40,"learnset":[{"level":1,"move":"t12_a"},{"level":7,"move":"t12_d"},{"level":13,"move":"t12_b"},{"level":27,"move":"t12_c"}],"present":{"art":{"kind":"image","url":"./assets/silhouettes/250.png"}}}]`), d = JSON.parse(`[{"id":1,"obtain":"啟程時可選。選定後記入已收服，另外兩位記為見過","food":"洛神茶","music":"鈴音","clue":"聽見清脆鈴音會豎起羽毛，也愛喝洛神茶。","prefer":"food","bodyArchetype":"winged","traitProfile":{"breathMs":2917,"weightShift":1.5499999999999998,"sway":1.68,"shadowSync":0.65,"ambient":"mote"}},{"id":2,"obtain":"墨墨升到二十級後進化","food":"洛神茶","music":"鈴音","clue":"仍喜歡鈴音，喝茶時會整理領結。","prefer":"music","bodyArchetype":"winged","traitProfile":{"breathMs":2934,"weightShift":1.9,"sway":1.96,"shadowSync":0.75,"ambient":"mote"}},{"id":3,"obtain":"墨金執事升到四十二級後進化","food":"便當","music":"鈴音","clue":"對整齊的鈴聲很敏感，也肯為便當停下腳步。","prefer":"food","bodyArchetype":"winged","traitProfile":{"breathMs":2951,"weightShift":2.25,"sway":2.24,"shadowSync":0.8500000000000001,"ambient":"mote"}},{"id":4,"obtain":"啟程時可選。選定後記入已收服，另外兩位記為見過","food":"便當","music":"鼓點","clue":"聞到便當會搖尾巴，聽見鼓點會跟著踏步。","prefer":"music","bodyArchetype":"nimble","traitProfile":{"breathMs":2568,"weightShift":2.5999999999999996,"sway":2.52,"shadowSync":0.55,"ambient":"leaf"}},{"id":5,"obtain":"阿柴升到二十級後進化","food":"便當","music":"鼓點","clue":"木紋毛會跟著鼓點抖動，便當能讓牠靠近。","prefer":"food","bodyArchetype":"quadruped","traitProfile":{"breathMs":3185,"weightShift":1.2,"sway":2.8,"shadowSync":0.65,"ambient":"leaf"}},{"id":6,"obtain":"木紋柴犬升到四十二級後進化","food":"便當","music":"鼓點","clue":"喜歡穩穩的鼓點，也肯為熱便當低頭。","prefer":"music","bodyArchetype":"quadruped","traitProfile":{"breathMs":3202,"weightShift":1.5499999999999998,"sway":1.4,"shadowSync":0.75,"ambient":"leaf"}},{"id":7,"obtain":"啟程時可選。選定後記入已收服，另外兩位記為見過","food":"清露","music":"溪聲","clue":"喜歡溪水聲，也會湊近清露的氣味。","prefer":"food","bodyArchetype":"quadruped","traitProfile":{"breathMs":3219,"weightShift":1.9,"sway":1.68,"shadowSync":0.8500000000000001,"ambient":"drop"}},{"id":8,"obtain":"灰灰升到二十級後進化","food":"清露","music":"溪聲","clue":"水紋會隨溪聲起伏，清露能讓牠放鬆。","prefer":"music","bodyArchetype":"quadruped","traitProfile":{"breathMs":3236,"weightShift":2.25,"sway":1.96,"shadowSync":0.55,"ambient":"drop"}},{"id":9,"obtain":"水紋灰貓升到四十二級後進化","food":"清露","music":"溪聲","clue":"聽見溪聲會瞇眼，清露是牠認得的味道。","prefer":"food","bodyArchetype":"quadruped","traitProfile":{"breathMs":3113,"weightShift":2.5999999999999996,"sway":2.24,"shadowSync":0.65,"ambient":"drop"}},{"id":10,"obtain":"晨露鎮與田埂路草叢可收服","food":"小辣椒","music":"蟲鳴","clue":"會循著蟲鳴探頭，也對小辣椒有興趣。","prefer":"music","bodyArchetype":"plant","traitProfile":{"breathMs":3630,"weightShift":1.2,"sway":2.52,"shadowSync":0.75,"ambient":"leaf"}},{"id":11,"obtain":"竹節仔升到十八級後進化","food":"小辣椒","music":"蟲鳴","clue":"竹節會跟著蟲鳴輕敲，小辣椒能吸引牠。","prefer":"food","bodyArchetype":"winged","traitProfile":{"breathMs":2947,"weightShift":1.5499999999999998,"sway":2.8,"shadowSync":0.8500000000000001,"ambient":"leaf"}},{"id":12,"obtain":"大竹節蟲升到四十二級後進化","food":"小辣椒","music":"蟲鳴","clue":"蟲鳴一停牠就張望，小辣椒能留住牠。","prefer":"music","bodyArchetype":"plant","traitProfile":{"breathMs":3664,"weightShift":1.9,"sway":1.4,"shadowSync":0.55,"ambient":"leaf"}},{"id":13,"obtain":"田埂路與山林可收服","food":"燈糖","music":"風鈴","clue":"喜歡風鈴輕響，也會啄食燈糖。","prefer":"food","bodyArchetype":"winged","traitProfile":{"breathMs":2981,"weightShift":2.25,"sway":1.68,"shadowSync":0.65,"ambient":"ribbon"}},{"id":14,"obtain":"啾啾鵲升到二十級後進化","food":"燈糖","music":"風鈴","clue":"藍翎會隨風鈴揚起，燈糖能讓牠靠近。","prefer":"music","bodyArchetype":"winged","traitProfile":{"breathMs":2998,"weightShift":2.5999999999999996,"sway":1.96,"shadowSync":0.75,"ambient":"ribbon"}},{"id":15,"obtain":"礦洞與高山可收服","food":"小辣椒","music":"鼓點","clue":"聽見鼓點會跺腳，小辣椒合牠的性子。","prefer":"food","bodyArchetype":"nimble","traitProfile":{"breathMs":2615,"weightShift":1.2,"sway":2.24,"shadowSync":0.8500000000000001,"ambient":"ember"}},{"id":16,"obtain":"火浣崽升到二十級後進化","food":"小辣椒","music":"鼓點","clue":"赤鬃會跟著鼓點揚起，也肯為小辣椒停下。","prefer":"music","bodyArchetype":"quadruped","traitProfile":{"breathMs":3232,"weightShift":1.5499999999999998,"sway":2.52,"shadowSync":0.55,"ambient":"ember"}},{"id":17,"obtain":"赤鬃浣升到四十二級後進化","food":"小辣椒","music":"鼓點","clue":"鼓點越穩牠越靠近，小辣椒是熟識的味道。","prefer":"food","bodyArchetype":"nimble","traitProfile":{"breathMs":2509,"weightShift":1.9,"sway":2.8,"shadowSync":0.65,"ambient":"ember"}},{"id":18,"obtain":"田園草叢可收服","food":"便當","music":"蟲鳴","clue":"會循著穀香與蟲鳴鑽出來，便當最能留住牠。","prefer":"music","bodyArchetype":"nimble","traitProfile":{"breathMs":2526,"weightShift":2.25,"sway":1.4,"shadowSync":0.75,"ambient":"mote"}},{"id":19,"obtain":"水域與淺棚可收服","food":"清露","music":"溪聲","clue":"殼紋會隨溪聲開合，清露能讓牠探出頭。","prefer":"food","bodyArchetype":"plant","traitProfile":{"breathMs":3643,"weightShift":2.5999999999999996,"sway":1.68,"shadowSync":0.8500000000000001,"ambient":"drop"}},{"id":20,"obtain":"刺螺仔升到二十級後進化","food":"清露","music":"溪聲","clue":"鐵殼聽見溪聲會放鬆，清露是牠肯靠近的原因。","prefer":"music","bodyArchetype":"heavy","traitProfile":{"breathMs":4260,"weightShift":1.2,"sway":1.96,"shadowSync":0.55,"ambient":"drop"}},{"id":21,"obtain":"城鎮附近可收服","food":"燈糖","music":"鼓點","clue":"喜歡穩鼓點，也會聞燈糖的甜味。","prefer":"food","bodyArchetype":"quadruped","traitProfile":{"breathMs":3177,"weightShift":1.5499999999999998,"sway":2.24,"shadowSync":0.65,"ambient":"dust"}},{"id":22,"obtain":"廟獅囝升到二十級後進化","food":"燈糖","music":"鼓點","clue":"鼓點能讓牠踏步，燈糖能讓牠低頭。","prefer":"music","bodyArchetype":"heavy","traitProfile":{"breathMs":4294,"weightShift":1.9,"sway":2.52,"shadowSync":0.75,"ambient":"dust"}},{"id":23,"obtain":"高山與礦洞可收服","food":"洛神茶","music":"風鈴","clue":"身子會跟著風鈴飄，洛神茶的香氣能留住牠。","prefer":"food","bodyArchetype":"mist","traitProfile":{"breathMs":3611,"weightShift":2.25,"sway":2.8,"shadowSync":0.8500000000000001,"ambient":"ribbon"}},{"id":24,"obtain":"雲朵朵升到二十級後進化","food":"洛神茶","music":"風鈴","clue":"風鈴一響雲絮就聚攏，洛神茶能讓牠停住。","prefer":"music","bodyArchetype":"quadruped","traitProfile":{"breathMs":3228,"weightShift":2.5999999999999996,"sway":1.4,"shadowSync":0.55,"ambient":"ribbon"}},{"id":25,"obtain":"礦洞與高山可收服","food":"霜核","music":"鈴音","clue":"刺毛聽見鈴音會收攏，也認得霜核的涼味。","prefer":"food","bodyArchetype":"nimble","traitProfile":{"breathMs":2505,"weightShift":1.2,"sway":1.68,"shadowSync":0.65,"ambient":"frost"}}]`), f = [ {
    id: `burst`,
    name: `爆氣進化`,
    oncePerBattle: !0,
    durationTurns: 4,
    minAffection: 0,
    statMult: {
        patk: 1.25,
        satk: 1.25,
        spe: 1.1
    },
    text: `爆出一層熱氣。`
}, {
    id: `burst_plus`,
    name: `特殊爆氣進化`,
    oncePerBattle: !0,
    durationTurns: 5,
    consumeItem: `burst_charm`,
    minAffection: 8,
    statMult: {
        patk: 1.4,
        satk: 1.4
    },
    text: `符紙燒完，氣勢變了。`
}, {
    id: `awaken`,
    name: `古島覺醒`,
    oncePerBattle: !0,
    durationTurns: 6,
    consumeItem: `awaken_shell`,
    minAffection: 30,
    minTierOrder: 2,
    statMult: {
        hp: 1.05,
        patk: 1.2,
        pdef: 1.2,
        satk: 1.2,
        sdef: 1.2
    },
    text: `想起島還很小的時候。`
}, {
    id: `giant`,
    name: `巨萌化`,
    oncePerBattle: !0,
    durationTurns: 2,
    consumeItem: `giant_candy`,
    shieldPercent: .3,
    statMult: {
        pdef: 1.25,
        sdef: 1.25,
        spe: .85
    },
    text: `胖了一圈，撞起來很軟。`
} ], p = {
    requiredType: `t03`,
    blockSecondary: [ `t01`, `t04` ],
    baseTier: `shallow`,
    deeperCombos: [ {
        secondary: `t06`,
        tier: `deep`
    }, {
        secondary: `t15`,
        tier: `trench`
    } ],
    stageBonus: {
        1: 0,
        2: 0,
        3: 1
    },
    affection: [ {
        min: 0,
        bonus: 0
    }, {
        min: 35,
        bonus: 1
    }, {
        min: 75,
        bonus: 1
    } ],
    blockOverridesGrant: !0,
    labels: {
        none: `不能潛`,
        shallow: `淺海`,
        deep: `深海`,
        trench: `海溝`
    }
}, m = {
    personalityFromA: .4,
    personalityFromB: .4,
    traitChance: {
        common: .55,
        rare: .3,
        legendary: .14,
        mythic: .05
    },
    maxTraits: 3,
    mutationChance: .08,
    failCooldownFactor: .4
}, h = {
    labels: {
        none: `不能騎`,
        land: `陸地`,
        water: `水面`,
        fly: `乘風`
    },
    kinds: {
        land: {},
        water: {},
        fly: {
            requiresFlag: `sky_ok`
        }
    }
}, g = {
    maxLevel: 45,
    sameTypeSkill: 1.2,
    partySize: 6,
    traitCountWeights: [ 35, 40, 20, 5 ],
    fleeFaster: .9,
    fleeSlower: .45,
    expA: 70,
    expB: 24,
    expC: 6,
    expDiv: 1,
    expAdd: 58,
    trainerExpMult: 1.6,
    winShells: 25,
    levelScaleBase: .3,
    levelScalePer: .012,
    varianceMin: .9,
    critChance: .05,
    critMult: 1.4,
    burnPatk: .85,
    burnChip: 10,
    poisonChip: 9,
    chillSpe: .8,
    stageStep: .2,
    stageCap: 2,
    hpDiv: 7,
    hpFlat: 18,
    otherDiv: 9,
    otherFlat: 6,
    oneTransformTotal: !0,
    affectionPerWin: 4,
    hatchCheck: !0,
    partnerChangeMaxLevel: 6
}, _ = {
    ".": {
        solid: !1,
        encounter: !1
    },
    ",": {
        solid: !1,
        encounter: !1
    },
    g: {
        solid: !1,
        encounter: !0
    },
    r: {
        solid: !1,
        encounter: !0
    },
    s: {
        solid: !1,
        encounter: !0
    },
    f: {
        solid: !1,
        encounter: !0
    },
    e: {
        solid: !1,
        encounter: !0
    },
    u: {
        solid: !1,
        encounter: !1
    },
    "=": {
        solid: !1,
        encounter: !1
    },
    "+": {
        solid: !1,
        encounter: !1
    },
    p: {
        solid: !1,
        encounter: !1
    },
    D: {
        solid: !1,
        encounter: !1
    },
    ">": {
        solid: !1,
        encounter: !1
    },
    "<": {
        solid: !1,
        encounter: !1
    },
    "^": {
        solid: !1,
        encounter: !1
    },
    v: {
        solid: !1,
        encounter: !1
    },
    "~": {
        solid: !0,
        needsRide: `water`,
        flyOk: !0
    },
    W: {
        solid: !0,
        needsRide: `water`,
        flyOk: !0
    },
    c: {
        solid: !0,
        needsRide: `fly`,
        flyOk: !0
    },
    t: {
        solid: !0
    },
    "#": {
        solid: !0
    },
    H: {
        solid: !0
    },
    F: {
        solid: !0
    },
    L: {
        solid: !0
    },
    b: {
        solid: !0
    }
}, v = {
    intro: `三位夥伴都願意跟你走。選哪一位，由你決定。`,
    recommendLabel: `一起上路`,
    changeLabel: `一起上路`,
    questions: [ {
        id: `pace`,
        text: `你走路比較像哪一種？`,
        options: [ {
            text: `先把事情排好`,
            scores: {
                4: 2,
                12: 1
            }
        }, {
            text: `想快點收工`,
            scores: {
                1: 1,
                7: 2,
                25: 0
            }
        }, {
            text: `看到亮的就追`,
            scores: {
                16: 2,
                18: 1
            }
        } ]
    }, {
        id: `weather`,
        text: `你比較不怕哪一種天氣？`,
        options: [ {
            text: `太陽很大`,
            scores: {
                1: 2,
                16: 1
            }
        }, {
            text: `下雨`,
            scores: {
                7: 2,
                18: 1
            }
        }, {
            text: `風很大`,
            scores: {
                4: 1,
                12: 1,
                18: 1
            }
        } ]
    }, {
        id: `trouble`,
        text: `遇到麻煩時你會？`,
        options: [ {
            text: `大聲把場面定住`,
            scores: {
                1: 2,
                12: 2
            }
        }, {
            text: `先寫下來`,
            scores: {
                4: 2
            }
        }, {
            text: `先找個地方坐下`,
            scores: {
                7: 2,
                16: 1
            }
        } ]
    }, {
        id: `snack`,
        text: `路上想帶什麼？`,
        options: [ {
            text: `熱茶`,
            scores: {
                4: 1,
                7: 2
            }
        }, {
            text: `很辣的東西`,
            scores: {
                1: 2,
                16: 1
            }
        }, {
            text: `可以分給別人的點心`,
            scores: {
                4: 1,
                12: 1,
                18: 2
            }
        } ]
    } ],
    candidates: [ {
        speciesId: 1,
        blurb: `爐邊抬頭挺胸的小主管`
    }, {
        speciesId: 4,
        blurb: `叼著木柴、很講義氣`
    }, {
        speciesId: 7,
        blurb: `腳掌留下濕濕的小梅花印`
    } ]
}, y = [ {
    id: `g1`,
    name: `田務`,
    faction: `keepers`,
    party: [ {
        speciesId: 20,
        level: 8
    }, {
        speciesId: 18,
        level: 9
    } ],
    intro: [ `田埂是我在顧的。`, `要比一場嗎？` ],
    win: [ `這枚赤銅信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 30
}, {
    id: `g2`,
    name: `岸守`,
    faction: `keepers`,
    party: [ {
        speciesId: 10,
        level: 12
    }, {
        speciesId: 14,
        level: 13
    } ],
    intro: [ `海岸的風很硬。` ],
    win: [ `這枚青晶信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 40
}, {
    id: `g3`,
    name: `潮務`,
    faction: `keepers`,
    party: [ {
        speciesId: 25,
        level: 16
    }, {
        speciesId: 11,
        level: 16
    } ],
    intro: [ `別把淺灘踩亂。` ],
    win: [ `這枚星輝信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 50
}, {
    id: `g4`,
    name: `燈正`,
    faction: `keepers`,
    party: [ {
        speciesId: 16,
        level: 18
    }, {
        speciesId: 24,
        level: 18
    } ],
    intro: [ `燈還沒滅。` ],
    win: [ `這枚玄鐵信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 50
}, {
    id: `g5`,
    name: `階守`,
    faction: `keepers`,
    party: [ {
        speciesId: 12,
        level: 20
    }, {
        speciesId: 13,
        level: 20
    } ],
    intro: [ `先學會站好。` ],
    win: [ `這枚月紋信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 60
}, {
    id: `g6`,
    name: `林務`,
    faction: `keepers`,
    party: [ {
        speciesId: 19,
        level: 22
    }, {
        speciesId: 22,
        level: 21
    } ],
    intro: [ `山上比較冷。` ],
    win: [ `這枚潮砂信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 60,
    rewardFlag: `sky_ok`
}, {
    id: `g7`,
    name: `嶺郵`,
    faction: `keepers`,
    party: [ {
        speciesId: 15,
        level: 24
    }, {
        speciesId: 21,
        level: 23
    } ],
    intro: [ `過嶺要有信物。` ],
    win: [ `這枚琥珀信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 70
}, {
    id: `g8`,
    name: `城門`,
    faction: `keepers`,
    party: [ {
        speciesId: 13,
        level: 26
    }, {
        speciesId: 17,
        level: 26
    } ],
    intro: [ `城門不是誰都能推。` ],
    win: [ `這枚雲母信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 80
}, {
    id: `g9`,
    name: `洞監`,
    faction: `keepers`,
    party: [ {
        speciesId: 11,
        level: 14
    }, {
        speciesId: 23,
        level: 15
    } ],
    intro: [ `要通過我的考驗，才算走完這段礦洞。` ],
    win: [ `這段礦洞，你和夥伴一起走完了。`, `這枚墨玉信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 40
}, {
    id: `g10`,
    name: `鹽長`,
    faction: `keepers`,
    party: [ {
        speciesId: 10,
        level: 18
    }, {
        speciesId: 25,
        level: 19
    } ],
    intro: [ `島上的鹽會黏手。` ],
    win: [ `這枚晨金信物給你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 60
}, {
    id: `poach1`,
    name: `籠販`,
    faction: `poachers`,
    party: [ {
        speciesId: 25,
        level: 7
    } ],
    intro: [ `這隻可以賣。` ],
    win: [ `……籠子還你。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 20
}, {
    id: `throne`,
    name: `現任`,
    faction: `throne`,
    party: [ {
        speciesId: 3,
        level: 28
    }, {
        speciesId: 6,
        level: 28
    }, {
        speciesId: 9,
        level: 28
    } ],
    intro: [ `十件信物都在？那就來。` ],
    win: [ `位子給你。別把夥伴當成貨。` ],
    lose: [ `先回去休息。` ],
    rewardShells: 200
} ], b = [ {
    id: `quest_start`,
    name: `雨暮驛館的初遇`,
    faction: `institute`,
    steps: [ {
        on: `flag`,
        id: `partner_ready`,
        text: `夥伴選好了。十枚特殊信物只能靠擊敗各地最強殿主取得。`
    } ],
    rewardItems: [ {
        id: `binder`,
        count: 2
    } ]
}, {
    id: `quest_field_call`,
    name: `田埂路的第一聲呼喚`,
    faction: `institute`,
    steps: [ {
        on: `flag`,
        id: `caught_wild`,
        text: `田埂路的第一聲呼喚已經回應。`
    } ],
    rewardItems: [ {
        id: `clip`,
        count: 2
    } ]
}, {
    id: `quest_poach`,
    name: `暗巷裡的違規鐵籠`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `poach1`,
        text: `違規鐵籠已經打開。`
    } ],
    rewardItems: [ {
        id: `clip`,
        count: 2
    } ]
}, {
    id: `quest_g1`,
    name: `巡田與農具的託付`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g1`,
        text: `這枚赤銅信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_01`,
        count: 3
    } ],
    rewardSkill: `focus`
}, {
    id: `quest_g2`,
    name: `潮岸路上的回聲`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g2`,
        text: `這枚青晶信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_02`,
        count: 3
    } ]
}, {
    id: `quest_g3`,
    name: `珊瑚埠的潮聲約定`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g3`,
        text: `這枚星輝信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_03`,
        count: 3
    } ],
    rewardSkill: `guard`
}, {
    id: `quest_g4`,
    name: `燈市鼓鳴前的夜路`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g4`,
        text: `這枚玄鐵信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_04`,
        count: 3
    } ]
}, {
    id: `quest_g5`,
    name: `翠嶺森林的林間試煉`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g5`,
        text: `這枚月紋信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_05`,
        count: 3
    }, {
        id: `frost_stone`,
        count: 1
    } ]
}, {
    id: `quest_g6`,
    name: `嶺道上的風聲`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g6`,
        text: `這枚潮砂信物給你。`
    } ],
    rewardFlag: `sky_ok`,
    rewardItems: [ {
        id: `ore_06`,
        count: 3
    } ],
    rewardSkill: `flow`
}, {
    id: `quest_g7`,
    name: `階鎮的石階約定`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g7`,
        text: `這枚琥珀信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_07`,
        count: 3
    } ]
}, {
    id: `quest_g8`,
    name: `嶺都門前的通報`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g8`,
        text: `這枚雲母信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_08`,
        count: 3
    } ],
    rewardSkill: `handy`
}, {
    id: `quest_g9`,
    name: `礦洞深處的守望試煉`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g9`,
        text: `這枚墨玉信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_09`,
        count: 3
    }, {
        id: `binder`,
        count: 2
    } ]
}, {
    id: `quest_g10`,
    name: `鹽岸盡頭的最後一問`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g10`,
        text: `這枚晨金信物給你。`
    } ],
    rewardItems: [ {
        id: `ore_10`,
        count: 3
    } ]
}, {
    id: `quest_ch1_cave`,
    name: `深入礦洞`,
    faction: `institute`,
    steps: [ {
        on: `flag`,
        id: `entered_cave`,
        text: `你走進了礦洞。穿過通道，去北側晶洞找洞監。`
    } ],
    rewardItems: [ {
        id: `clip`,
        count: 2
    } ]
}, {
    id: `quest_ch1_sign`,
    name: `礦洞警告牌`,
    faction: `institute`,
    steps: [ {
        on: `flag`,
        id: `read_cave_sign`,
        text: `警告牌寫著：前有深坑小心落石。`
    } ],
    rewardItems: []
}, {
    id: `quest_ch1_warden`,
    name: `洞監考驗`,
    faction: `keepers`,
    steps: [ {
        on: `beat`,
        id: `g9`,
        text: `你通過了洞監的考驗。回到晨露鎮，向米穗回報。`
    } ],
    rewardItems: [ {
        id: `clip`,
        count: 2
    } ]
}, {
    id: `quest_ch1_return`,
    name: `回鎮回報`,
    faction: `institute`,
    steps: [ {
        on: `flag`,
        id: `chapter1_reported`,
        text: `第一章走完了。晨露鎮、田埂路和礦洞都可以繼續自由探索。`
    } ],
    rewardItems: []
} ], x = [ {
    id: `institute`,
    name: `手帖所`
}, {
    id: `keepers`,
    name: `各地委託人`
}, {
    id: `poachers`,
    name: `籠販`,
    hostile: !0
}, {
    id: `throne`,
    name: `嶺都`
} ], ee = [ {
    id: `general`,
    name: `港邊雜貨`,
    items: [ {
        id: `clip`,
        price: 40
    }, {
        id: `roselle`,
        price: 30
    }, {
        id: `bento`,
        price: 80
    }, {
        id: `dew`,
        price: 40
    }, {
        id: `binder`,
        price: 20
    }, {
        id: `nest_fiber`,
        price: 80
    }, {
        id: `checklist`,
        price: 60
    }, {
        id: `chili`,
        price: 40
    }, {
        id: `lantern_candy`,
        price: 40
    }, {
        id: `burst_charm`,
        price: 90
    }, {
        id: `giant_candy`,
        price: 90
    } ]
}, {
    id: `capital-shop`,
    name: `城裡舖子`,
    items: [ {
        id: `kin_fruit`,
        price: 180
    }, {
        id: `frost_stone`,
        price: 200
    }, {
        id: `trait_cloth`,
        price: 150
    }, {
        id: `tide_bead`,
        price: 120
    }, {
        id: `awaken_shell`,
        price: 140
    } ]
} ], te = {
    continents: [ {
        id: `south-land`,
        name: `曦原大陸`,
        blurb: `港、田和一條很長的海岸。`
    }, {
        id: `salt-isles`,
        name: `鹽礁群島`,
        blurb: `要渡海才到得了的島。`
    }, {
        id: `north-range`,
        name: `北嶺大陸`,
        blurb: `山比較高，路的盡頭有一座城。`
    } ],
    nations: [ {
        id: `harbor-realm`,
        name: `曦原王國`,
        continent: `south-land`,
        blurb: `靠海的國家，委託很多。`
    }, {
        id: `salt-realm`,
        name: `鹽邦`,
        continent: `salt-isles`,
        blurb: `用鹽晶做記號的島國。`
    }, {
        id: `lantern-realm`,
        name: `燈市國`,
        continent: `south-land`,
        blurb: `夜裡不關燈的城。`
    }, {
        id: `throne-realm`,
        name: `嶺都國`,
        continent: `north-range`,
        blurb: `現在的統治者住在這裡。`
    } ],
    progression: {
        tokenTag: `token`,
        required: 10,
        finalTrainer: `throne`,
        victoryFlag: `crowned`,
        counterLabel: `信物`,
        readyText: `十件信物齊了。你可以去城裡挑戰現在的統治者。`,
        lockedText: `信物還沒齊，對方不會見你。`,
        winText: `對方把位子讓出來了。往後這片海域的委託，會先寫你的名字。`,
        craftLabel: `鑄造`
    }
}, ne = {
    start: `bay-town`,
    regions: [ {
        id: `bay-town`,
        name: `晨露鎮`,
        kind: `town`,
        file: `bay-town.json`,
        continent: `south-land`,
        nation: `harbor-realm`
    }, {
        id: `field-route`,
        name: `田埂路`,
        kind: `route`,
        file: `field-route.json`,
        continent: `south-land`,
        nation: `harbor-realm`
    }, {
        id: `coast-route`,
        name: `潮岸路`,
        kind: `route`,
        file: `coast-route.json`,
        continent: `south-land`,
        nation: `harbor-realm`
    }, {
        id: `coral-town`,
        name: `珊瑚埠`,
        kind: `town`,
        file: `coral-town.json`,
        continent: `south-land`,
        nation: `harbor-realm`
    }, {
        id: `lantern-road`,
        name: `燈籠路`,
        kind: `route`,
        file: `lantern-road.json`,
        continent: `south-land`,
        nation: `lantern-realm`
    }, {
        id: `lantern-town`,
        name: `燈市`,
        kind: `town`,
        file: `lantern-town.json`,
        continent: `south-land`,
        nation: `lantern-realm`
    }, {
        id: `temple-town`,
        name: `階鎮`,
        kind: `town`,
        file: `temple-town.json`,
        continent: `south-land`,
        nation: `lantern-realm`
    }, {
        id: `forest-path`,
        name: `林道`,
        kind: `route`,
        file: `forest-path.json`,
        continent: `north-range`,
        nation: `throne-realm`
    }, {
        id: `high-pass`,
        name: `嶺道`,
        kind: `route`,
        file: `high-pass.json`,
        continent: `north-range`,
        nation: `throne-realm`
    }, {
        id: `capital`,
        name: `嶺都`,
        kind: `town`,
        file: `capital.json`,
        continent: `north-range`,
        nation: `throne-realm`
    }, {
        id: `cave-ore`,
        name: `礦洞`,
        kind: `cave`,
        file: `cave-ore.json`,
        continent: `south-land`,
        nation: `harbor-realm`
    }, {
        id: `sea-lane`,
        name: `鹽海航路`,
        kind: `sea`,
        file: `sea-lane.json`,
        continent: `salt-isles`,
        nation: `salt-realm`
    }, {
        id: `salt-isle`,
        name: `鹽礁`,
        kind: `town`,
        file: `salt-isle.json`,
        continent: `salt-isles`,
        nation: `salt-realm`
    }, {
        id: `under-shelf`,
        name: `淺棚`,
        kind: `underwater`,
        file: `under-shelf.json`,
        continent: `south-land`,
        nation: `harbor-realm`
    } ]
}, S = {
    places: [ {
        id: `bay-town`,
        name: `晨露鎮`,
        kind: `town`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `harbor-realm`,
        nationName: `曦原王國`,
        spawn: {
            x: 16,
            y: 12
        },
        exits: [ {
            x: 16,
            y: 17,
            map: `field-route`,
            tx: 16,
            ty: 1,
            open: !0
        }, {
            x: 17,
            y: 17,
            map: `field-route`,
            tx: 17,
            ty: 1,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `field-route`,
        name: `田埂路`,
        kind: `route`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `harbor-realm`,
        nationName: `曦原王國`,
        spawn: {
            x: 16,
            y: 1
        },
        exits: [ {
            x: 16,
            y: 0,
            map: `bay-town`,
            tx: 16,
            ty: 15,
            open: !0
        }, {
            x: 17,
            y: 0,
            map: `bay-town`,
            tx: 17,
            ty: 15,
            open: !0
        }, {
            x: 0,
            y: 8,
            map: `bay-town`,
            tx: 16,
            ty: 15,
            open: !0
        }, {
            x: 0,
            y: 9,
            map: `bay-town`,
            tx: 17,
            ty: 15,
            open: !0
        }, {
            x: 27,
            y: 2,
            map: `cave-ore`,
            tx: 23,
            ty: 33,
            open: !0
        }, {
            x: 31,
            y: 10,
            map: ``,
            tx: 0,
            ty: 0,
            open: !1,
            reason: `前方新區域籌備中`
        }, {
            x: 31,
            y: 11,
            map: ``,
            tx: 0,
            ty: 0,
            open: !1,
            reason: `前方新區域籌備中`
        } ],
        openWhen: null
    }, {
        id: `coast-route`,
        name: `潮岸路`,
        kind: `route`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `harbor-realm`,
        nationName: `曦原王國`,
        spawn: {
            x: 3,
            y: 12
        },
        exits: [ {
            x: 0,
            y: 12,
            map: `field-route`,
            tx: 29,
            ty: 11,
            open: !0
        }, {
            x: 57,
            y: 12,
            map: `coral-town`,
            tx: 1,
            ty: 16,
            open: !0
        }, {
            x: 29,
            y: 23,
            map: `sea-lane`,
            tx: 2,
            ty: 8,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `coral-town`,
        name: `珊瑚埠`,
        kind: `town`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `harbor-realm`,
        nationName: `曦原王國`,
        spawn: {
            x: 23,
            y: 19
        },
        exits: [ {
            x: 0,
            y: 16,
            map: `coast-route`,
            tx: 56,
            ty: 12,
            open: !0
        }, {
            x: 23,
            y: 0,
            map: `lantern-road`,
            tx: 24,
            ty: 16,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `lantern-road`,
        name: `燈籠路`,
        kind: `route`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `lantern-realm`,
        nationName: `燈市國`,
        spawn: {
            x: 3,
            y: 9
        },
        exits: [ {
            x: 24,
            y: 17,
            map: `coral-town`,
            tx: 23,
            ty: 1,
            open: !0
        }, {
            x: 24,
            y: 0,
            map: `lantern-town`,
            tx: 20,
            ty: 26,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `lantern-town`,
        name: `燈市`,
        kind: `town`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `lantern-realm`,
        nationName: `燈市國`,
        spawn: {
            x: 20,
            y: 17
        },
        exits: [ {
            x: 20,
            y: 27,
            map: `lantern-road`,
            tx: 24,
            ty: 1,
            open: !0
        }, {
            x: 39,
            y: 14,
            map: `temple-town`,
            tx: 1,
            ty: 14,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `temple-town`,
        name: `階鎮`,
        kind: `town`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `lantern-realm`,
        nationName: `燈市國`,
        spawn: {
            x: 19,
            y: 17
        },
        exits: [ {
            x: 0,
            y: 14,
            map: `lantern-town`,
            tx: 38,
            ty: 14,
            open: !0
        }, {
            x: 19,
            y: 0,
            map: `forest-path`,
            tx: 20,
            ty: 22,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `forest-path`,
        name: `林道`,
        kind: `route`,
        continentId: `north-range`,
        continentName: `北嶺大陸`,
        nationId: `throne-realm`,
        nationName: `嶺都國`,
        spawn: {
            x: 3,
            y: 12
        },
        exits: [ {
            x: 20,
            y: 23,
            map: `temple-town`,
            tx: 19,
            ty: 1,
            open: !0
        }, {
            x: 20,
            y: 0,
            map: `high-pass`,
            tx: 18,
            ty: 20,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `high-pass`,
        name: `嶺道`,
        kind: `route`,
        continentId: `north-range`,
        continentName: `北嶺大陸`,
        nationId: `throne-realm`,
        nationName: `嶺都國`,
        spawn: {
            x: 3,
            y: 11
        },
        exits: [ {
            x: 18,
            y: 21,
            map: `forest-path`,
            tx: 20,
            ty: 1,
            open: !0
        }, {
            x: 18,
            y: 0,
            map: `capital`,
            tx: 22,
            ty: 30,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `capital`,
        name: `嶺都`,
        kind: `town`,
        continentId: `north-range`,
        continentName: `北嶺大陸`,
        nationId: `throne-realm`,
        nationName: `嶺都國`,
        spawn: {
            x: 22,
            y: 19
        },
        exits: [ {
            x: 22,
            y: 31,
            map: `high-pass`,
            tx: 18,
            ty: 1,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `cave-ore`,
        name: `礦洞`,
        kind: `cave`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `harbor-realm`,
        nationName: `曦原王國`,
        spawn: {
            x: 23,
            y: 33
        },
        exits: [ {
            x: 23,
            y: 35,
            map: `field-route`,
            tx: 27,
            ty: 3,
            open: !0
        }, {
            x: 24,
            y: 35,
            map: `field-route`,
            tx: 27,
            ty: 3,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `sea-lane`,
        name: `鹽海航路`,
        kind: `sea`,
        continentId: `salt-isles`,
        continentName: `鹽礁群島`,
        nationId: `salt-realm`,
        nationName: `鹽邦`,
        spawn: {
            x: 2,
            y: 8
        },
        exits: [ {
            x: 0,
            y: 8,
            map: `coast-route`,
            tx: 29,
            ty: 22,
            open: !0
        }, {
            x: 35,
            y: 8,
            map: `salt-isle`,
            tx: 1,
            ty: 13,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `salt-isle`,
        name: `鹽礁`,
        kind: `town`,
        continentId: `salt-isles`,
        continentName: `鹽礁群島`,
        nationId: `salt-realm`,
        nationName: `鹽邦`,
        spawn: {
            x: 18,
            y: 16
        },
        exits: [ {
            x: 0,
            y: 13,
            map: `sea-lane`,
            tx: 34,
            ty: 8,
            open: !0
        } ],
        openWhen: null
    }, {
        id: `under-shelf`,
        name: `淺棚`,
        kind: `underwater`,
        continentId: `south-land`,
        continentName: `曦原大陸`,
        nationId: `harbor-realm`,
        nationName: `曦原王國`,
        spawn: {
            x: 4,
            y: 9
        },
        exits: [],
        openWhen: null
    } ]
}, C = {
    shells: 300,
    items: {
        clip: 8,
        roselle: 4,
        bento: 1,
        binder: 2
    },
    map: `bay-town`,
    x: 16,
    y: 12
}, re = {
    t01: [ {
        level: 1,
        move: `t01_a`
    }, {
        level: 7,
        move: `t01_d`
    }, {
        level: 13,
        move: `t01_b`
    }, {
        level: 27,
        move: `t01_c`
    } ],
    t02: [ {
        level: 1,
        move: `t02_a`
    }, {
        level: 7,
        move: `t02_d`
    }, {
        level: 13,
        move: `t02_b`
    }, {
        level: 27,
        move: `t02_c`
    } ],
    t03: [ {
        level: 1,
        move: `t03_a`
    }, {
        level: 7,
        move: `t03_d`
    }, {
        level: 13,
        move: `t03_b`
    }, {
        level: 27,
        move: `t03_c`
    } ],
    t04: [ {
        level: 1,
        move: `t04_a`
    }, {
        level: 7,
        move: `t04_d`
    }, {
        level: 13,
        move: `t04_b`
    }, {
        level: 27,
        move: `t04_c`
    } ],
    t05: [ {
        level: 1,
        move: `t05_a`
    }, {
        level: 7,
        move: `t05_d`
    }, {
        level: 13,
        move: `t05_b`
    }, {
        level: 27,
        move: `t05_c`
    } ],
    t06: [ {
        level: 1,
        move: `t06_a`
    }, {
        level: 7,
        move: `t06_d`
    }, {
        level: 13,
        move: `t06_b`
    }, {
        level: 27,
        move: `t06_c`
    } ],
    t07: [ {
        level: 1,
        move: `t07_a`
    }, {
        level: 7,
        move: `t07_d`
    }, {
        level: 13,
        move: `t07_b`
    }, {
        level: 27,
        move: `t07_c`
    } ],
    t08: [ {
        level: 1,
        move: `t08_a`
    }, {
        level: 7,
        move: `t08_d`
    }, {
        level: 13,
        move: `t08_b`
    }, {
        level: 27,
        move: `t08_c`
    } ],
    t09: [ {
        level: 1,
        move: `t09_a`
    }, {
        level: 7,
        move: `t09_d`
    }, {
        level: 13,
        move: `t09_b`
    }, {
        level: 27,
        move: `t09_c`
    } ],
    t10: [ {
        level: 1,
        move: `t10_a`
    }, {
        level: 7,
        move: `t10_d`
    }, {
        level: 13,
        move: `t10_b`
    }, {
        level: 27,
        move: `t10_c`
    } ],
    t11: [ {
        level: 1,
        move: `t11_a`
    }, {
        level: 7,
        move: `t11_d`
    }, {
        level: 13,
        move: `t11_b`
    }, {
        level: 27,
        move: `t11_c`
    } ],
    t12: [ {
        level: 1,
        move: `t12_a`
    }, {
        level: 7,
        move: `t12_d`
    }, {
        level: 13,
        move: `t12_b`
    }, {
        level: 27,
        move: `t12_c`
    } ],
    t13: [ {
        level: 1,
        move: `t13_a`
    }, {
        level: 7,
        move: `t13_d`
    }, {
        level: 13,
        move: `t13_b`
    }, {
        level: 27,
        move: `t13_c`
    } ],
    t14: [ {
        level: 1,
        move: `t14_a`
    }, {
        level: 7,
        move: `t14_d`
    }, {
        level: 13,
        move: `t14_b`
    }, {
        level: 27,
        move: `t14_c`
    } ],
    t15: [ {
        level: 1,
        move: `t15_a`
    }, {
        level: 7,
        move: `t15_d`
    }, {
        level: 13,
        move: `t15_b`
    }, {
        level: 27,
        move: `t15_c`
    } ],
    t16: [ {
        level: 1,
        move: `t16_a`
    }, {
        level: 7,
        move: `t16_d`
    }, {
        level: 13,
        move: `t16_b`
    }, {
        level: 27,
        move: `t16_c`
    } ],
    t17: [ {
        level: 1,
        move: `t17_a`
    }, {
        level: 7,
        move: `t17_d`
    }, {
        level: 13,
        move: `t17_b`
    }, {
        level: 27,
        move: `t17_c`
    } ],
    t18: [ {
        level: 1,
        move: `t18_a`
    }, {
        level: 7,
        move: `t18_d`
    }, {
        level: 13,
        move: `t18_b`
    }, {
        level: 27,
        move: `t18_c`
    } ],
    t19: [ {
        level: 1,
        move: `t19_a`
    }, {
        level: 7,
        move: `t19_d`
    }, {
        level: 13,
        move: `t19_b`
    }, {
        level: 27,
        move: `t19_c`
    } ],
    t20: [ {
        level: 1,
        move: `t20_a`
    }, {
        level: 7,
        move: `t20_d`
    }, {
        level: 13,
        move: `t20_b`
    }, {
        level: 27,
        move: `t20_c`
    } ],
    t21: [ {
        level: 1,
        move: `t21_a`
    }, {
        level: 7,
        move: `t21_d`
    }, {
        level: 13,
        move: `t21_b`
    }, {
        level: 27,
        move: `t21_c`
    } ],
    t22: [ {
        level: 1,
        move: `t22_a`
    }, {
        level: 7,
        move: `t22_d`
    }, {
        level: 13,
        move: `t22_b`
    }, {
        level: 27,
        move: `t22_c`
    } ],
    t23: [ {
        level: 1,
        move: `t23_a`
    }, {
        level: 7,
        move: `t23_d`
    }, {
        level: 13,
        move: `t23_b`
    }, {
        level: 27,
        move: `t23_c`
    } ],
    t24: [ {
        level: 1,
        move: `t24_a`
    }, {
        level: 7,
        move: `t24_d`
    }, {
        level: 13,
        move: `t24_b`
    }, {
        level: 27,
        move: `t24_c`
    } ]
}, ie = {
    title: `《伴途》`,
    subtitle: `一格一格走出門的夥伴手帖`,
    intro: [ `歡迎。這片海域有好幾塊大陸，也不只一個國家。`, `三位夥伴都可以自己選，選好就能上路。`, `各地委託會給礦。十枚特殊信物只能靠擊敗各地最強殿主取得。`, `十件信物齊了，才能去城裡挑戰現在的統治者。` ],
    currency: `海貝`
}, ae = {
    lines: [ `下雨的傍晚。旅人驛館門口，朝霧婆婆撐著傘，把你拉進屋。`, `朝霧婆婆：全身濕透了還站在門口？進來、進來，爐邊有位置。`, `墨墨站在爐邊的木架上，抬頭挺胸，像在巡視。`, `墨墨：新來的？先報上名來。這裡的柴火，是我在管。`, `阿柴叼著一塊木柴跑過來，尾巴搖得飛快。`, `阿柴：汪！你也來幫忙嗎？`, `灰灰從窗台跳下來，腳掌留下濕濕的小梅花印。`, `灰灰：喵……外面雨好大，你從哪裡來的？`, `朝霧婆婆：先喝這碗熱湯。這三個小家伙在驛館住了一陣子，一直想找人一起出門。`, `朝霧婆婆：路上遇到困難，你會先顧自己，還是先顧身邊的夥伴？`, `朝霧婆婆：我看，這三個都願意跟你走。選哪一個，你自己決定。`, `朝霧婆婆：聽說城裡有隻小獅子，愛在城門口跺腳。山上也有白白捲捲的東西在打瞌睡，靠近冷處還有隻身上暖烘烘的小傢伙。`, `朝霧婆婆：去吧，路上記得吃飯。` ],
    skip: `你在旅人驛館選了第一隻夥伴，準備上路。`,
    narrator: {
        name: `旁白`,
        portrait: `./portraits/portrait_zhaowu.webp`
    },
    cast: [ {
        prefix: `朝霧婆婆：`,
        name: `朝霧婆婆`,
        portrait: `./portraits/portrait_zhaowu.webp`
    }, {
        prefix: `墨墨：`,
        name: `墨墨`,
        portrait: `./assets/sprites/001.png`
    }, {
        prefix: `阿柴：`,
        name: `阿柴`,
        portrait: `./assets/sprites/004.png`
    }, {
        prefix: `灰灰：`,
        name: `灰灰`,
        portrait: `./assets/sprites/007.png`
    } ]
};

function oe(e) {
    return new Map(e.map(e => [ e.id, e ]));
}

function se() {
    let se = t, ce = r, w = u, le = new Map(d.map(e => [ e.id, e ]));
    for (let e of w) {
        let t = le.get(e.id);
        t && (e.obtain = t.obtain, e.catchPref = {
            food: t.food,
            music: t.music,
            clue: t.clue,
            prefer: t.prefer
        }, e.bodyArchetype = t.bodyArchetype, e.traitProfile = t.traitProfile);
    }
    let ue = o, de = s, fe = l, pe = a, me = i, he = y, ge = ee, _e = {
        stats: e,
        types: se,
        typeById: oe(se),
        typeOrder: n.order,
        chart: n.matrix,
        tiers: ce,
        tierById: oe(ce),
        personalities: me,
        personalityById: oe(me),
        rarities: pe.rarities,
        rarityById: oe(pe.rarities),
        traits: pe.traits,
        traitById: oe(pe.traits),
        moves: ue,
        moveById: oe(ue),
        items: de,
        itemById: oe(de),
        skills: fe,
        skillById: oe(fe),
        recipes: c,
        species: w,
        speciesById: new Map(w.map(e => [ e.id, e ])),
        transforms: f,
        transformById: oe(f),
        dive: p,
        breed: m,
        ride: h,
        rules: g,
        tiles: _,
        quiz: v,
        trainers: he,
        trainerById: oe(he),
        quests: b,
        factions: x,
        shops: ge,
        shopById: oe(ge),
        mapIndex: ne.regions,
        places: S.places,
        placeById: new Map(S.places.map(e => [ e.id, e ])),
        startMap: ne.start,
        newGame: C,
        learnPlans: re,
        world: te,
        meta: ie,
        opening: ae
    };
    if (_e.types.length !== _e.chart.length || _e.chart.some(e => e.length !== _e.types.length)) throw Error(`type chart is not square`);
    return _e;
}

var ce = [ {
    id: `smith`,
    left: 3,
    right: 9,
    back: 10,
    front: 15,
    gate: [ 6, 7 ],
    house: {
        x0: 5,
        x1: 8,
        y0: 12,
        y1: 14
    },
    door: {
        x: 6,
        y: 14
    }
}, {
    id: `grocery`,
    left: 21,
    right: 25,
    back: 10,
    front: 15,
    gate: [ 23, 24 ],
    house: {
        x0: 22,
        x1: 24,
        y0: 12,
        y1: 14
    },
    door: {
        x: 23,
        y: 14
    }
} ];

function w(e, t, n, r) {
    let i = e[n];
    !i || t < 0 || t >= i.length || (e[n] = i.slice(0, t) + r + i.slice(t + 1));
}

function le(e) {
    if (e.id !== `bay-town`) return e;
    let t = e.rows.map(e => e);
    for (let e of ce) {
        for (let n = e.back; n <= e.front; n++) for (let r = e.left; r <= e.right; r++) {
            let i = r === e.left || r === e.right || n === e.back || n === e.front, a = n === e.front && e.gate.includes(r), o = r >= e.house.x0 && r <= e.house.x1 && n >= e.house.y0 && n <= e.house.y1, s = r === e.door.x && n === e.door.y;
            a || s ? w(t, r, n, `D`) : i ? w(t, r, n, `F`) : o ? w(t, r, n, `H`) : w(t, r, n, `.`);
        }
        for (let n of e.gate) t[e.front + 1]?.[n] && t[e.front + 1][n] !== `t` && t[e.front + 1][n] !== `~` && w(t, n, e.front + 1, `,`);
    }
    for (let e = 16; e <= 22; e++) (t[15]?.[e] === `.` || t[15]?.[e] === `,`) && w(t, e, 15, `,`), 
    (t[16]?.[e] === `.` || t[16]?.[e] === `,`) && w(t, e, 16, `,`);
    for (let e of [ 6, 7 ]) for (let n of [ 23, 24 ]) {
        let r = t[e]?.[n];
        (r === `.` || r === `,` || r === `F`) && w(t, n, e, `,`);
    }
    for (let e = 11; e <= 14; e++) t[e]?.[26] === `F` && w(t, 26, e, `.`);
    return {
        ...e,
        rows: t
    };
}

var ue = `modulepreload`, de = function(e, t) {
    return new URL(e, t).href;
}, fe = {}, pe = {}, me = function(e) {
    return e.pathname.endsWith(`.css`);
}, he = function(e, t, n) {
    if (t in e) return e[t];
    let r = n();
    if (!r) {
        e[t] = void 0;
        return;
    }
    let i = r.then(() => {
        e[t] = void 0;
    }, n => {
        throw delete e[t], n;
    });
    return e[t] = i, i;
}, ge = function(e, t, n) {
    let r = Promise.resolve();
    if (t && t.length > 0) {
        let e, i = document.querySelector(`meta[property=csp-nonce]`), a = i?.nonce || i?.getAttribute(`nonce`);
        function o(e) {
            return Promise.all(e.map(e => Promise.resolve(e).then(e => ({
                status: `fulfilled`,
                value: e
            }), e => ({
                status: `rejected`,
                reason: e
            }))));
        }
        function s(e) {
            return import.meta.resolve ? new URL(import.meta.resolve(e)) : new URL(e, import.meta.url);
        }
        r = o(t.map(t => {
            t = de(t, n);
            let r = s(t), i = me(r);
            return he(fe, r.href, () => {
                if (e === void 0) {
                    e = {
                        all: new Set,
                        styles: new Set
                    };
                    let t = document.getElementsByTagName(`link`);
                    for (let n = t.length - 1; n >= 0; n--) {
                        let r = t[n];
                        e.all.add(r.href), r.rel === `stylesheet` && e.styles.add(r.href);
                    }
                }
                let t = i ? e.styles : e.all, n = i ? pe[r.href] : void 0;
                if (!n && t.has(r.href)) return;
                let o = document.createElement(`link`);
                if (o.rel = i ? `stylesheet` : ue, i || (o.as = `script`), o.crossOrigin = ``, o.href = r.href, 
                a && o.setAttribute(`nonce`, a), n && delete pe[r.href], n?.isConnected ? n.replaceWith(o) : document.head.appendChild(o), 
                i) return new Promise((e, t) => {
                    let n = i => {
                        o.removeEventListener(`load`, n), o.removeEventListener(`error`, n), i.type === `error` ? (pe[r.href] = o, 
                        t(Error(`Unable to preload CSS for ${r}`))) : e(i);
                    };
                    o.addEventListener(`load`, n), o.addEventListener(`error`, n);
                });
            });
        }).filter(e => e !== void 0));
    }
    function i(e) {
        let t = new Event(`vite:preloadError`, {
            cancelable: !0
        });
        if (t.payload = e, window.dispatchEvent(t), !t.defaultPrevented) throw e;
    }
    return r.then(t => {
        for (let e of t || []) e.status === `rejected` && i(e.reason);
        return e().catch(i);
    });
}, _e = Object.assign({
    "./tables/regions/bay-town.json": () => ge(() => import(`./bay-town-Bt338yJO.js`), [], import.meta.url),
    "./tables/regions/capital.json": () => ge(() => import(`./capital-DgnPWETZ.js`), [], import.meta.url),
    "./tables/regions/cave-ore.json": () => ge(() => import(`./cave-ore-DbOBoGOU.js`), [], import.meta.url),
    "./tables/regions/coast-route.json": () => ge(() => import(`./coast-route-CkUL_XCZ.js`), [], import.meta.url),
    "./tables/regions/coral-town.json": () => ge(() => import(`./coral-town-BeQ8vKCC.js`), [], import.meta.url),
    "./tables/regions/field-route.json": () => ge(() => import(`./field-route-B4hJslfL.js`), [], import.meta.url),
    "./tables/regions/forest-path.json": () => ge(() => import(`./forest-path-B8y3db0D.js`), [], import.meta.url),
    "./tables/regions/high-pass.json": () => ge(() => import(`./high-pass-B56PzBBT.js`), [], import.meta.url),
    "./tables/regions/lantern-road.json": () => ge(() => import(`./lantern-road-BMvLPCwZ.js`), [], import.meta.url),
    "./tables/regions/lantern-town.json": () => ge(() => import(`./lantern-town-BUmeoyIp.js`), [], import.meta.url),
    "./tables/regions/salt-isle.json": () => ge(() => import(`./salt-isle-CwU8utOa.js`), [], import.meta.url),
    "./tables/regions/sea-lane.json": () => ge(() => import(`./sea-lane-BkHoMKDZ.js`), [], import.meta.url),
    "./tables/regions/temple-town.json": () => ge(() => import(`./temple-town-BjCSvcwM.js`), [], import.meta.url),
    "./tables/regions/under-shelf.json": () => ge(() => import(`./under-shelf-CGQJ96Qz.js`), [], import.meta.url)
});

function ve(e, t = ``) {
    return e ? e.continentName + `／` + e.nationName : t;
}

function ye(e) {
    let t = se().placeById.get(e.id);
    return t ? {
        ...e,
        name: t.name,
        continent: t.continentId,
        nation: t.nationId,
        placeNote: ve(t, e.placeNote),
        spawn: {
            ...t.spawn
        }
    } : e;
}

async function be(e) {
    let t = _e[`./tables/regions/${e}.json`];
    if (!t) throw Error(`missing region ` + e);
    return le(ye((await t()).default));
}

var xe = {
    bgm: .45,
    cry: .72,
    sfx: .75,
    ui: .42,
    step: .25
}, Se = `bantu:bgm`, Ce = `bantu:sfx`, we = [ `master`, `bgm`, `step`, `cry`, `battle`, `ui` ], Te = {
    master: {
        on: `bantu:master-on`,
        vol: `bantu:master`
    },
    bgm: {
        on: `bantu:bgm-on`,
        vol: Se
    },
    step: {
        on: `bantu:footsteps`,
        vol: `bantu:step`
    },
    cry: {
        on: `bantu:cry-on`,
        vol: `bantu:cry`
    },
    battle: {
        on: `bantu:battle-on`,
        vol: `bantu:battle`
    },
    ui: {
        on: `bantu:ui-on`,
        vol: `bantu:ui`
    }
};

function Ee() {
    return {
        master: {
            on: !0,
            vol: 100
        },
        bgm: {
            on: !0,
            vol: 70
        },
        step: {
            on: !0,
            vol: 80
        },
        cry: {
            on: !0,
            vol: 80
        },
        battle: {
            on: !0,
            vol: 80
        },
        ui: {
            on: !0,
            vol: 80
        }
    };
}

function De(e) {
    return Number.isFinite(e) ? Math.max(0, Math.min(100, Math.round(e))) : 0;
}

function Oe(e, t, n) {
    try {
        let r = n?.getItem(e);
        return r == null || r === `` ? t : De(Number(r));
    } catch {
        return t;
    }
}

function ke(e, t, n) {
    try {
        n?.setItem(e, String(De(t)));
    } catch {}
}

function Ae() {
    return typeof localStorage > `u` ? null : localStorage;
}

function je(e = Ae()) {
    return Oe(Se, 70, e);
}

function Me(e = Ae()) {
    return Oe(Ce, 80, e);
}

function Ne(e, t = Ae()) {
    ke(Se, e, t);
}

function Pe(e, t = Ae()) {
    ke(Ce, e, t);
}

function Fe(e, t, n) {
    try {
        let r = n?.getItem(e);
        return r == null || r === `` ? t : r !== `0`;
    } catch {
        return t;
    }
}

function Ie(e, t, n) {
    try {
        n?.setItem(e, t ? `1` : `0`);
    } catch {}
}

function Le(e, t) {
    return (e.master.on ? De(e.master.vol) / 100 : 0) * (e[t].on ? De(e[t].vol) / 100 : 0);
}

function Re(e) {
    return {
        master: e.master.on ? De(e.master.vol) / 100 : 0,
        bgm: xe.bgm * (e.bgm.on ? De(e.bgm.vol) / 100 : 0),
        cry: xe.cry * (e.cry.on ? De(e.cry.vol) / 100 : 0),
        battle: xe.sfx * (e.battle.on ? De(e.battle.vol) / 100 : 0),
        ui: xe.ui * (e.ui.on ? De(e.ui.vol) / 100 : 0),
        step: xe.step * (e.step.on ? De(e.step.vol) / 100 : 0)
    };
}

function ze(e = Ae()) {
    let t = Ee(), n = Me(e), r = (() => {
        try {
            return e?.getItem(`bantu:mute`) === `1`;
        } catch {
            return !1;
        }
    })(), i = e?.getItem(Te.master.on);
    return {
        master: {
            on: i == null || i === `` ? !r : i !== `0`,
            vol: Oe(Te.master.vol, t.master.vol, e)
        },
        bgm: {
            on: Fe(Te.bgm.on, !0, e),
            vol: je(e)
        },
        step: {
            on: Fe(Te.step.on, !0, e),
            vol: Oe(Te.step.vol, n, e)
        },
        cry: {
            on: Fe(Te.cry.on, !0, e),
            vol: Oe(Te.cry.vol, n, e)
        },
        battle: {
            on: Fe(Te.battle.on, !0, e),
            vol: Oe(Te.battle.vol, n, e)
        },
        ui: {
            on: Fe(Te.ui.on, !0, e),
            vol: Oe(Te.ui.vol, n, e)
        }
    };
}

function Be(e, t = Ae()) {
    for (let n of we) Ie(Te[n].on, e[n].on, t), ke(Te[n].vol, e[n].vol, t);
    Ie(`bantu:mute`, !e.master.on, t), Ne(e.bgm.vol, t), Pe(e.battle.vol, t);
}

function Ve(e = Ae()) {
    let t = Ee();
    return Be(t, e), t;
}

var T = null, He = null, Ue = null, We = null, Ge = 0, E = null, Ke = null, qe = null, D = null, O = null, k = Ee(), A = !1, Je = new Set, j = `none`, Ye = 0, Xe = 0, Ze = 0, Qe = !1, $e = 0, et = 0, tt = null, nt = null, rt = `none`, it = null, at = 0, ot = !0, st = `bantu:mute`, ct = `bantu:footsteps`, lt = 260, ut = new Map, dt = new Map, ft = [ `hit_wind`, `capture_cage`, `capture_success`, `comm_rhythm`, `ui_cancel`, `capture_fail`, `hit_electric`, `level_up`, `ui_confirm`, `hit_earth`, `hit_normal`, `hit_bug`, `evolve`, `hit_grass`, `hit_fire`, `hit_water` ], pt = {
    t01: `hit_fire`,
    t02: `hit_grass`,
    t03: `hit_water`,
    t04: `hit_electric`,
    t05: `hit_earth`,
    t07: `hit_wind`,
    t08: `hit_bug`
};

function mt(e) {
    try {
        localStorage.setItem(st, e ? `1` : `0`);
    } catch {}
}

function ht(e) {
    try {
        localStorage.setItem(ct, e ? `1` : `0`);
    } catch {}
}

k = typeof localStorage > `u` ? Ee() : ze(), A = !k.master.on, ot = k.step.on, k.bgm.vol, 
k.battle.vol;

function gt() {
    for (let e of Je) e();
}

function _t(e) {
    return Je.add(e), () => Je.delete(e);
}

function vt() {
    return k;
}

function M() {
    return typeof AudioContext > `u` ? null : (T || (T = new AudioContext, He = T.createGain(), 
    Ue = T.createGain(), We = T.createGain(), E = T.createGain(), Ke = T.createGain(), 
    qe = T.createGain(), D = T.createGain(), O = T.createGain(), He.gain.value = +!A, 
    Ue.connect(We), We.connect(He), We.gain.value = 1, E.connect(He), Ke.connect(He), 
    qe.connect(He), D.connect(He), O.connect(He), He.connect(T.destination), yt()), 
    T);
}

function yt() {
    let e = Re(k);
    He && (He.gain.value = e.master), Ue && (Ue.gain.value = e.bgm), E && (E.gain.value = e.battle), 
    Ke && (Ke.gain.value = e.battle), qe && (qe.gain.value = e.cry), D && (D.gain.value = e.ui), 
    O && (O.gain.value = e.step);
}

function bt(e) {
    return Le(k, e) > 0;
}

function xt() {
    let e = M();
    return !!e && Qe && e.state === `running` && !A && k.master.vol > 0;
}

function N(e) {
    return `./assets/audio/` + e;
}

function St(e) {
    let t = e.length, n = e.numberOfChannels, r = 0, i = t - 1, a = t => {
        for (let r = 0; r < n; r++) if (Math.abs(e.getChannelData(r)[t] ?? 0) > .004) return !0;
        return !1;
    };
    for (;r < t - 1 && !a(r); ) r += 1;
    for (;i > r && !a(i); ) --i;
    let o = Math.min(32, Math.floor((i - r) * .002));
    return r = Math.min(i - 1, r + o), i = Math.max(r + 1, i - o), {
        start: r / e.sampleRate,
        end: (i + 1) / e.sampleRate
    };
}

async function Ct(e) {
    let t = M();
    if (t && !ut.has(e)) try {
        let n = await fetch(e);
        if (!n.ok) return;
        let r = await t.decodeAudioData(await n.arrayBuffer());
        ut.set(e, r), e.includes(`/bgm/`) && dt.set(e, St(r));
    } catch {}
}

function wt() {
    return [ ...Array.from({
        length: 25
    }, (e, t) => N(`cries/` + String(t + 1).padStart(3, `0`) + `.mp3`)), N(`footsteps/grass.mp3`), N(`footsteps/water.mp3`), N(`footsteps/stone.mp3`), N(`footsteps/bridge.mp3`), ...ft.map(e => N(`sfx/` + e + `.mp3`)), N(`bgm/town.mp3`), N(`bgm/route.mp3`), N(`bgm/battle.mp3`) ];
}

function Tt() {
    if (tt) return tt;
    let e = wt();
    return tt = Promise.all(e.map(e => Ct(e))).then(() => {
        j !== `none` && Mt(j);
    });
}

function Et(e, t = 1, n = 0, r = 1, i = Ke) {
    let a = M(), o = ut.get(e);
    if (a && o && i && Qe && !A && k.master.vol > 0 && a.state !== `running`) return a.resume().then(() => {
        Et(e, t, n, r, i);
    }), !0;
    if (!a || !i || !o || !xt() || i.gain.value <= 0) return !1;
    let s = a.createBufferSource(), c = a.createGain();
    return s.buffer = o, s.playbackRate.value = r, c.gain.value = t, s.connect(c), c.connect(i), 
    s.start(a.currentTime + Math.max(0, n)), !0;
}

function Dt() {
    if (it) {
        try {
            it.stop();
        } catch {}
        it.disconnect(), it = null;
    }
}

function Ot(e, t = 1) {
    let n = M(), r = ut.get(e);
    if (n && r && O && Qe && !A && n.state !== `running` && bt(`step`)) return n.resume().then(() => {
        Ot(e, t);
    }), !0;
    if (!n || !O || !r || !xt() || !bt(`step`)) return !1;
    Dt();
    let i = n.createBufferSource(), a = n.createGain();
    return i.buffer = r, i.playbackRate.value = .95 + Math.random() * .1, a.gain.value = t, 
    i.connect(a), a.connect(O), i.start(), it = i, i.onended = () => {
        it === i && (it = null);
    }, !0;
}

function kt() {
    if (nt) {
        try {
            nt.stop();
        } catch {}
        nt.disconnect(), nt = null, rt = `none`;
    }
}

function At(e) {
    return e === `battle` ? N(`bgm/battle.mp3`) : e === `field` ? N(`bgm/route.mp3`) : e === `town` ? N(`bgm/town.mp3`) : ``;
}

function jt(e, t) {
    let n = M();
    if (!n || !We) return;
    let r = n.currentTime;
    We.gain.cancelScheduledValues(r), We.gain.setValueAtTime(We.gain.value, r), We.gain.linearRampToValueAtTime(e, r + t);
}

function Mt(e) {
    let t = M(), n = At(e), r = n ? ut.get(n) : void 0;
    if (!t || !Ue || !r || !xt() || !bt(`bgm`) || e === `none`) return !1;
    if (nt && rt === e) return !0;
    kt();
    let i = dt.get(n) ?? {
        start: 0,
        end: r.duration
    }, a = t.createBufferSource();
    return a.buffer = r, a.loop = !0, a.loopStart = i.start, a.loopEnd = Math.max(i.start + .05, i.end), 
    a.connect(Ue), a.start(0, i.start), nt = a, rt = e, !0;
}

function Nt() {
    return A;
}

function Pt() {
    A = !k.master.on, ot = k.step.on, k.bgm.vol, k.battle.vol, Be(k), mt(A), ht(ot), 
    yt(), A || !k.bgm.on || k.bgm.vol <= 0 || k.master.vol <= 0 ? kt() : j !== `none` && Mt(j), 
    ot && bt(`step`) || Dt(), gt();
}

function Ft(e) {
    return k = {
        ...k,
        master: {
            ...k.master,
            on: !e
        }
    }, Pt(), A;
}

function It() {
    return Ft(!A);
}

function Lt() {
    return ot;
}

function Rt(e) {
    return k = {
        ...k,
        step: {
            ...k.step,
            on: e
        }
    }, Pt(), ot;
}

function zt() {
    return Rt(!ot);
}

function Bt(e, t) {
    return k = {
        ...k,
        [e]: {
            ...k[e],
            vol: De(t)
        }
    }, Pt(), k[e].vol;
}

function Vt(e, t) {
    return k = {
        ...k,
        [e]: {
            ...k[e],
            on: t
        }
    }, Pt(), k[e].on;
}

function Ht(e) {
    return Vt(e, !k[e].on);
}

function Ut() {
    return k = Ve(), Pt(), k;
}

function Wt(e) {
    if (P(), e === `step`) at = 0, un(`grass`); else if (e === `cry`) an({
        family: `bird`,
        pitch: 520,
        partial: 2,
        vibrato: 6,
        noise: .1,
        attack: .04,
        hold: .08,
        release: .12
    }, 0, 1); else if (e === `battle`) gn(`t01`); else if (e === `bgm`) {
        let e = M();
        if (!e || !Ue || !bt(`bgm`)) return;
        F(392, e.currentTime, .18, `sine`, .28, Ue), F(523, e.currentTime + .12, .2, `triangle`, .2, Ue);
    } else Zt();
}

function P() {
    let e = M();
    e && (Qe = !0, e.state === `suspended` && e.resume().then(() => {
        j !== `none` && Mt(j);
    }), Tt(), Ze ||= window.setInterval(Jt, 90), j !== `none` && Mt(j));
}

function F(e, t, n, r, i, a) {
    let o = M();
    if (!o || !a || A || !Qe || o.state !== `running` || a.gain.value <= 0) return;
    let s = o.createOscillator(), c = o.createGain();
    s.type = r, s.frequency.setValueAtTime(e, t), c.gain.setValueAtTime(1e-4, t), c.gain.exponentialRampToValueAtTime(i, t + .018), 
    c.gain.exponentialRampToValueAtTime(1e-4, t + n), s.connect(c), c.connect(a), s.start(t), 
    s.stop(t + n + .03);
}

function I(e, t, n, r = 800, i = E) {
    let a = M();
    if (!a || !i || A || !Qe || a.state !== `running` || i.gain.value <= 0) return;
    let o = Math.max(1, Math.floor(a.sampleRate * t)), s = a.createBuffer(1, o, a.sampleRate), c = s.getChannelData(0);
    for (let e = 0; e < o; e++) c[e] = (Math.random() * 2 - 1) * (1 - e / o);
    let l = a.createBufferSource(), u = a.createBiquadFilter(), d = a.createGain();
    l.buffer = s, u.type = `highpass`, u.frequency.value = r, d.gain.setValueAtTime(n, e), 
    d.gain.exponentialRampToValueAtTime(1e-4, e + t), l.connect(u), u.connect(d), d.connect(i), 
    l.start(e), l.stop(e + t + .02);
}

var Gt = [ 261.63, 293.66, 329.63, 392, 440, 392, 329.63, 293.66 ], Kt = [ 196, 246.94, 293.66, 329.63, 293.66, 246.94, 220, 246.94 ], qt = [ 220, 261.63, 329.63, 293.66, 246.94, 329.63, 392, 329.63 ];

function Jt() {
    let e = M();
    if (!e || !Ue || j === `none` || A || !Qe || !bt(`bgm`) || e.state !== `running` || nt && rt === j || Mt(j) || tt && !ut.has(At(j))) return;
    let t = j === `battle` ? .28 : j === `field` ? .42 : .48;
    for (Xe < e.currentTime && (Xe = e.currentTime + .04); Xe < e.currentTime + .35; ) {
        let e = j === `battle` ? qt : j === `field` ? Kt : Gt, n = e[Ye % e.length], r = j === `battle` ? `triangle` : `sine`;
        F(n, Xe, t * 1.6, r, j === `battle` ? .55 : .42, Ue), Ye % 2 == 0 && F(n * 2, Xe + .02, t * .9, `sine`, .16, Ue), 
        Ye % 4 == 0 && F(n / 2, Xe, t * 2.2, `triangle`, .22, Ue), j !== `battle` && Ye % 8 == 3 && F(n * 1.5, Xe + t * .4, t * 1.8, `sine`, .12, Ue), 
        Ye += 1, Xe += t;
    }
}

function Yt(e) {
    if (j === e) {
        e !== `none` && Mt(e);
        return;
    }
    let t = j;
    j = e, Ye = 0;
    let n = M();
    Xe = n ? n.currentTime + .05 : 0;
    let r = ++Ge;
    nt && t !== `none` && n ? (jt(0, .22), window.setTimeout(() => {
        r === Ge && (kt(), We && (We.gain.value = 0), e !== `none` && Mt(e) && jt(1, .28));
    }, 230)) : (kt(), e !== `none` && (We && (We.gain.value = 0), Mt(e) && jt(1, .28)));
}

function Xt(e, t = .9, n = 0, r = 1, i = Ke) {
    return P(), M(), Et(N(`sfx/` + e + `.mp3`), t, n, r, i);
}

function Zt() {
    if (Xt(`ui_confirm`, .7, 0, 1, D)) return;
    let e = M();
    e && (F(740, e.currentTime, .06, `triangle`, .35, D), F(980, e.currentTime + .02, .05, `sine`, .18, D));
}

function Qt() {
    if (Xt(`ui_cancel`, .7, 0, 1, D)) return;
    let e = M();
    e && F(330, e.currentTime, .08, `sine`, .16, D);
}

function $t() {
    let e = M();
    e && F(620 + Math.random() * 40, e.currentTime, .035, `sine`, .12, D);
}

function en() {
    if (P(), A || (M(), Et(N(`footsteps/grass.mp3`), .7, 0, 1, O))) return;
    let e = M();
    e && (I(e.currentTime, .16, .18, 1200, O), F(180, e.currentTime, .08, `triangle`, .08, O));
}

function tn() {
    P();
    let e = M();
    e && (I(e.currentTime, .22, .22, 700), F(330, e.currentTime, .12, `triangle`, .28, E), 
    F(494, e.currentTime + .08, .16, `sine`, .22, E));
}

function nn(e, t, n, r, i) {
    let a = M();
    if (!a) return null;
    let o = a.createBiquadFilter();
    return o.type = `bandpass`, o.frequency.setValueAtTime(n, e), o.frequency.exponentialRampToValueAtTime(Math.max(80, n * 1.18), e + t), 
    o.Q.value = r, o.connect(i), o;
}

function rn(e, t = 0) {
    let n = M();
    if (!n || !qe || A || !xt() || !bt(`cry`)) return;
    let r = n.currentTime + t, i = e.attack + e.hold + e.release, a = e.family, o = a === `heavy` || a === `crow` || e.pitch < 180, s = n.createOscillator(), c = n.createOscillator(), l = n.createOscillator(), u = n.createGain(), d = nn(r, i, o ? e.pitch * 1.6 : e.pitch * 2.4, a === `bug` ? 8 : 4.5, u);
    s.type = a === `bug` || a === `metal` ? `sawtooth` : o ? `triangle` : `sine`, c.type = a === `fire` ? `sawtooth` : `triangle`, 
    l.type = `sine`;
    let f = e.pitch * (a === `bird` ? 1.08 : a === `cat` ? 1.12 : 1), p = e.pitch * (a === `crow` ? .78 : a === `cat` ? .74 : a === `water` || a === `frost` ? 1.28 : a === `fire` ? 1.42 : .92);
    s.frequency.setValueAtTime(f, r), s.frequency.exponentialRampToValueAtTime(Math.max(40, p), r + i), 
    c.frequency.setValueAtTime(e.pitch * e.partial, r), c.frequency.exponentialRampToValueAtTime(Math.max(50, e.pitch * e.partial * .9), r + i), 
    l.frequency.setValueAtTime(e.pitch * .5, r);
    let m = n.createOscillator(), h = n.createGain();
    m.frequency.value = e.vibrato, h.gain.value = a === `bug` ? e.pitch * .07 : e.pitch * .025, 
    m.connect(h), h.connect(s.frequency), u.gain.setValueAtTime(1e-4, r), u.gain.exponentialRampToValueAtTime(o ? .32 : .2, r + Math.max(.02, e.attack)), 
    u.gain.setValueAtTime(o ? .24 : .16, r + e.attack + e.hold), u.gain.exponentialRampToValueAtTime(1e-4, r + i), 
    d ? (s.connect(d), c.connect(d), l.connect(d)) : (s.connect(u), c.connect(u)), u.connect(qe), 
    s.start(r), c.start(r), l.start(r), m.start(r), s.stop(r + i + .04), c.stop(r + i + .04), 
    l.stop(r + i + .04), m.stop(r + i + .04), I(r, Math.min(.22, i), Math.max(.04, e.noise) * (o ? .28 : .16), a === `bug` ? 1800 : o ? 280 : 700, qe);
}

function an(e, t = 0, n) {
    if (P(), A) return;
    let r = typeof performance < `u` ? performance.now() : Date.now();
    if (!(n && n === et && r - $e < 700) && !(r - $e < 180)) {
        if ($e = r, et = n ?? 0, n && n >= 1 && n <= 25) {
            let r = N(`cries/` + String(n).padStart(3, `0`) + `.mp3`);
            if (M(), Et(r, .85, t, 1, qe)) return;
            if (!ut.has(r)) {
                Ct(r).then(() => {
                    M(), Et(r, .85, 0, 1, qe) || rn(e, 0);
                });
                return;
            }
        }
        rn(e, t);
    }
}

function on(e, t, n = `impact`) {
    P();
    let r = M();
    if (!r || !E || A || !bt(`battle`)) return;
    let i = r.currentTime;
    if (n === `windup`) {
        F(t * .42, i, .16, `sine`, .12, E), F(t * .66, i + .05, .14, `triangle`, .1, E), 
        I(i, .12, .08, e === `fire` ? 500 : 900);
        return;
    }
    if (n === `travel`) {
        I(i, .14, .12, e === `water` ? 1400 : 700), F(t * .9, i, .1, `triangle`, .1, E), 
        F(t * 1.3, i + .04, .08, `sine`, .08, E);
        return;
    }
    let a = e === `fire` ? `hit_fire` : e === `water` ? `hit_water` : e === `grass` ? `hit_grass` : `hit_normal`;
    e !== `buff` && ut.has(N(`sfx/` + a + `.mp3`)) || (F(Math.max(50, t * .28), i, .12, `triangle`, .28, E), 
    e === `fire` ? (I(i, .24, .2, 380), F(t * .7, i, .18, `sawtooth`, .12, E), F(t * 1.1, i + .06, .2, `triangle`, .08, E)) : e === `water` ? (I(i, .2, .16, 1200), 
    F(t, i, .14, `sine`, .16, E), F(t * 1.5, i + .05, .18, `sine`, .1, E)) : e === `grass` ? (I(i, .16, .16, 1700), 
    F(t * 1.3, i, .1, `triangle`, .12, E)) : e === `metal` || e === `melee` ? (I(i, .1, .18, 500), 
    F(t * 1.6, i, .08, `triangle`, .14, E), F(t * 2.2, i + .03, .12, `sine`, .08, E)) : e === `buff` ? (F(t * .8, i, .18, `sine`, .14, E), 
    F(t * 1.2, i + .08, .2, `sine`, .1, E)) : (F(t * .9, i, .16, `sine`, .14, E), F(t * 1.4, i + .06, .18, `triangle`, .1, E)));
}

function sn() {
    T && T.state === `running` && T.suspend();
}

function cn() {
    T && T.state === `suspended` && !A && Qe && T.resume().then(() => {
        j !== `none` && Mt(j);
    });
}

function ln(e) {
    let t = M();
    if (!t || !O || !xt() || !bt(`step`)) return;
    let n = t.currentTime;
    e === `stone` ? (F(920, n, .04, `triangle`, .08, O), I(n, .04, .05, 1800, O)) : e === `grass` ? (I(n, .08, .08, 1400, O), 
    F(240, n, .05, `sine`, .04, O)) : e === `bridge` ? (F(420, n, .07, `triangle`, .08, O), 
    F(640, n + .02, .05, `sine`, .04, O)) : e === `water` ? (I(n, .1, .07, 900, O), 
    F(280, n, .06, `sine`, .05, O)) : (F(180, n, .06, `triangle`, .07, O), I(n, .05, .05, 600, O));
}

function un(e, t = lt, n = !1) {
    if (P(), !ot) return;
    let r = performance.now();
    r - at < t || (at = r, Ot(N(`footsteps/` + (e === `dirt` ? `grass` : e) + `.mp3`), n ? .45 : 1) || ln(e));
}

function dn(e) {
    P();
    let t = M();
    if (!t || A || !bt(`bgm`)) return;
    let n = Math.max(0, .05 - e * .008);
    n <= .004 || I(t.currentTime, .18, n, 700, Ue);
}

function fn() {
    P();
    let e = M();
    e && !A && (F(140, e.currentTime, .08, `triangle`, .12, E), I(e.currentTime, .05, .06, 400));
}

function pn(e) {
    if (e === `close` ? Xt(`ui_cancel`, .45, 0, 1, D) : Xt(`ui_confirm`, .4, 0, 1, D)) return;
    P();
    let t = M();
    if (!t || A) return;
    let n = t.currentTime;
    e === `open` ? (F(392, n, .1, `sine`, .1, D), F(523, n + .06, .12, `triangle`, .08, D)) : e === `page` ? (I(n, .05, .05, 1600, D), 
    F(660, n, .04, `sine`, .05, D)) : F(330, n, .1, `sine`, .08, D);
}

function mn() {
    P();
    let e = M();
    if (!e || A) return;
    let t = e.currentTime;
    F(294, t, .16, `sine`, .1, E), F(440, t + .08, .18, `triangle`, .08, E);
}

function hn() {
    P();
    let e = M();
    e && !A && (F(880, e.currentTime, .08, `triangle`, .16, E), F(1174, e.currentTime + .05, .1, `sine`, .12, E));
}

function gn(e) {
    if (Xt(e && pt[e] || `hit_normal`, .85)) return;
    let t = M();
    t && (I(t.currentTime, .1, .2, 400), F(160, t.currentTime, .12, `triangle`, .3, E));
}

function _n() {
    Xt(`capture_cage`, .9) || yn();
}

function vn() {
    P();
    let e = M();
    e && E && !A && bt(`battle`) && (F(180, e.currentTime, .16, `triangle`, .22, E), 
    F(110, e.currentTime + .08, .22, `sine`, .16, E));
}

function yn() {
    if (Xt(`capture_success`, .95)) return;
    P();
    let e = M();
    if (!e) return;
    let t = e.currentTime;
    F(392, t, .16, `sine`, .28, E), F(523.25, t + .12, .18, `sine`, .26, E), F(659.25, t + .24, .28, `triangle`, .24, E);
}

function bn() {
    if (Xt(`capture_fail`, .9)) return;
    P();
    let e = M();
    e && F(220, e.currentTime, .16, `triangle`, .2, E);
}

function xn() {
    if (Xt(`comm_rhythm`, .8)) return;
    P();
    let e = M();
    e && F(660, e.currentTime, .08, `sine`, .2, E);
}

function Sn() {
    if (Xt(`level_up`, .9)) return;
    P();
    let e = M();
    if (!e) return;
    let t = e.currentTime;
    F(523.25, t, .14, `sine`, .26, E), F(659.25, t + .1, .14, `sine`, .24, E), F(783.99, t + .2, .16, `sine`, .22, E), 
    F(1046.5, t + .32, .28, `triangle`, .2, E);
}

function Cn() {
    Xt(`evolve`, .95) || Sn();
}

function wn() {
    P();
    let e = M();
    e && xt() && F(196, e.currentTime, .18, `sine`, .08, E);
}

var Tn = {
    1: L(`bird`, 2900, 3.2, 2.4, .07, .9, 0, 0, !1, R(`crow`, 196, 1.49, .18, .03, .16, .22, 4.2)),
    2: L(`bird`, 3040, 2.6, 2.1, .05, .7, 0, 0, !1, R(`crow`, 174, 1.46, .16, .035, .18, .24, 3.6)),
    3: L(`bird`, 3180, 2.2, 1.8, .04, .55, 0, 0, !1, R(`crow`, 156, 1.42, .14, .04, .2, .28, 3.1)),
    4: L(`beast`, 3100, 2.4, 3.1, .03, 0, .2, 0, !1, R(`cat`, 248, 2.01, .08, .04, .14, .26, 5.4)),
    5: L(`beast`, 3220, 2.1, 2.8, .025, 0, .15, 0, !1, R(`cat`, 228, 1.98, .07, .045, .16, .28, 4.8)),
    6: L(`beast`, 3340, 1.8, 2.5, .02, 0, .1, 0, !1, R(`cat`, 208, 1.94, .06, .05, .18, .3, 4.2)),
    7: L(`beast`, 3080, 2.8, 3.4, .035, 0, .25, 0, !1, R(`cat`, 312, 2.12, .05, .05, .18, .32, 6.1)),
    8: L(`beast`, 3160, 2.5, 3.2, .03, 0, .2, 0, !0, R(`cat`, 286, 2.08, .06, .05, .2, .34, 5.6)),
    9: L(`float`, 3520, 2.2, 5.4, .02, 0, 0, 0, !0, R(`water`, 264, 1.5, .1, .02, .12, .3, 3.4)),
    10: L(`bug`, 2400, 1.4, 1.6, .02, 0, .85, 1.6, !1, R(`bug`, 740, 2.4, .42, .01, .08, .1, 18)),
    11: L(`bug`, 2520, 1.2, 1.4, .018, 0, .7, 1.3, !1, R(`bug`, 680, 2.28, .38, .012, .09, .12, 16)),
    12: L(`bug`, 2640, 1.1, 1.3, .016, 0, .55, 1.1, !1, R(`bug`, 620, 2.16, .34, .014, .1, .14, 14)),
    13: L(`bird`, 2860, 3.6, 2.8, .08, 1, 0, 0, !1, R(`bird`, 880, 1.67, .12, .015, .07, .12, 9.5)),
    14: L(`bird`, 2980, 3.1, 2.5, .07, .85, 0, 0, !1, R(`bird`, 812, 1.62, .1, .018, .08, .14, 8.4)),
    15: L(`beast`, 3e3, 2.6, 3, .03, 0, .3, 0, !1, R(`fire`, 340, 1.8, .28, .02, .1, .16, 7.2)),
    16: L(`beast`, 3120, 2.3, 2.7, .028, 0, .22, 0, !1, R(`fire`, 308, 1.74, .26, .022, .12, .18, 6.4)),
    17: L(`heavy`, 3960, 1.2, 2, .012, 0, 0, 0, !1, R(`fire`, 220, 1.52, .22, .03, .16, .24, 3.8)),
    18: L(`beast`, 2760, 3.4, 3.6, .04, 0, .4, .4, !1, R(`cat`, 420, 2.2, .09, .02, .08, .14, 8.8)),
    19: L(`float`, 3600, 1.6, 4.8, .015, 0, 0, 0, !0, R(`water`, 392, 1.33, .16, .018, .1, .26, 2.8)),
    20: L(`heavy`, 4200, .8, 1.6, .008, 0, 0, 0, !1, R(`metal`, 286, 2.76, .12, .01, .14, .32, 11)),
    21: L(`heavy`, 4040, 1, 1.9, .01, 0, 0, 0, !1, R(`heavy`, 98, 1.5, .2, .04, .22, .3, 2.4)),
    22: L(`heavy`, 4200, .7, 1.5, .008, 0, 0, 0, !1, R(`heavy`, 82, 1.48, .18, .045, .26, .34, 2.1)),
    23: L(`float`, 3600, 2, 6.2, .025, 0, 0, 0, !0, R(`wind`, 510, 1.25, .2, .03, .16, .28, 4.6)),
    24: L(`float`, 3480, 2.4, 6.8, .03, 0, 0, 0, !0, R(`wind`, 460, 1.28, .24, .025, .14, .26, 5.2)),
    25: L(`beast`, 2920, 2.2, 2.6, .03, 0, .35, .8, !1, R(`frost`, 540, 1.88, .14, .016, .09, .18, 7.6))
};

function L(e, t, n, r, i, a, o, s, c, l) {
    return {
        style: e,
        breathMs: t,
        sway: n,
        bob: r,
        tilt: i,
        flap: a,
        hop: o,
        tremor: s,
        particles: c,
        cry: l
    };
}

function R(e, t, n, r, i, a, o, s) {
    return {
        family: e,
        pitch: t,
        partial: n,
        noise: r,
        attack: i,
        hold: a,
        release: o,
        vibrato: s
    };
}

function En(e) {
    return e.includes(`t08`) ? `bug` : e.includes(`t07`) || e.includes(`t12`) ? `bird` : e.includes(`t06`) || e.includes(`t10`) || e.includes(`t21`) || e.includes(`t05`) ? `heavy` : e.includes(`t03`) || e.includes(`t15`) || e.includes(`t17`) || e.includes(`t09`) ? `float` : e.includes(`t02`) ? `plant` : `beast`;
}

function Dn(e, t) {
    return e.includes(`t23`) || e.includes(`t10`) || e.includes(`t21`) ? `metal` : e.includes(`t01`) || e.includes(`t18`) ? `fire` : e.includes(`t03`) ? `water` : e.includes(`t08`) ? `bug` : e.includes(`t09`) ? `frost` : e.includes(`t07`) ? `wind` : t === `bird` ? `bird` : t === `heavy` ? `heavy` : t === `bug` ? `bug` : `cat`;
}

var On = {
    bird: 2900,
    beast: 3100,
    bug: 2400,
    heavy: 4200,
    float: 3600,
    plant: 3800
};

function kn(e, t) {
    let n = En(t), r = Dn(t, n), i = On[n] + e * 17 % 161 - 80, a = 140 + e * 37 % 720;
    return L(n, i, 1.1 + e % 7 * .28, 1.4 + e % 5 * .42, .012 + e % 6 * .008, n === `bird` ? .45 + e % 5 * .1 : 0, n === `bug` ? .4 + e % 4 * .12 : n === `beast` ? .12 : 0, n === `bug` ? .8 + e % 5 * .16 : 0, n === `float`, R(r, a, 1.2 + e % 9 * .11, .06 + e % 8 * .03, .012 + e % 5 * .006, .07 + e % 6 * .02, .12 + e % 7 * .025, 2.2 + e % 11 * .7));
}

function An(e, t = []) {
    let n = Tn[e] ?? kn(e, t), r = [ e, n.style, n.breathMs, n.cry.family, n.cry.pitch, n.cry.partial, n.cry.hold ].join(`:`);
    return {
        id: e,
        ...n,
        signature: r
    };
}

function jn(e, t, n = 0) {
    return Mn(e, t, n);
}

function Mn(e, t, n = 0) {
    let r = Math.sin(t / e.breathMs * Math.PI * 2 + n), i = Math.sin(t / (e.breathMs * 1.7) * Math.PI * 2 + n * .6), a = (t + n * 180) % e.breathMs / e.breathMs;
    if (e.style === `bird`) {
        let t = a > .72 && a < .86 ? Math.sin((a - .72) / .14 * Math.PI) * e.flap : 0, n = a > .18 && a < .3 ? Math.sin((a - .18) / .12 * Math.PI) : 0, o = a > .42 && a < .58 ? Math.sin((a - .42) / .16 * Math.PI) : 0;
        return {
            x: i * e.sway + o * 2,
            y: r * e.bob - n * 3 + o * 1.5,
            rot: r * e.tilt + n * .04 + o * .08,
            sx: 1 + t * .08,
            sy: 1 - t * .04 + r * .015
        };
    }
    if (e.style === `beast`) {
        let t = a > .62 && a < .78 ? Math.sin((a - .62) / .16 * Math.PI) : 0, n = a > .12 && a < .28 ? Math.sin((a - .12) / .16 * Math.PI) : 0;
        return {
            x: i * e.sway * .4 + n * 2.4,
            y: r * e.bob + t * 2 + n * 1.2,
            rot: i * e.tilt + n * .06,
            sx: 1 + t * .04,
            sy: 1 + r * .03 - t * .05
        };
    }
    if (e.style === `bug`) {
        let n = Math.sin(t / 46 + e.id) * e.tremor, i = a > .8 && a < .92 ? Math.sin((a - .8) / .12 * Math.PI) * e.hop : 0, o = Math.sin(t / 180 + e.id * .7) * .05;
        return {
            x: n,
            y: r * e.bob - i * 7,
            rot: n * .01 + o,
            sx: 1,
            sy: 1 + i * .04
        };
    }
    return e.style === `heavy` ? {
        x: 0,
        y: r * e.bob,
        rot: 0,
        sx: 1 + r * .012,
        sy: 1 + r * .028
    } : e.style === `float` ? {
        x: Math.sin(t / 900 + e.id) * e.sway,
        y: r * e.bob,
        rot: i * e.tilt,
        sx: 1,
        sy: 1 + r * .02
    } : {
        x: i * e.sway * 1.4,
        y: r * e.bob * .6,
        rot: i * (e.tilt + .03),
        sx: 1,
        sy: 1 + r * .018
    };
}

var Nn = new Set([ `t01`, `t18` ]), Pn = new Set([ `t03`, `t09`, `t17` ]), Fn = new Set([ `t02` ]), In = new Set([ `t10`, `t21`, `t23` ]), Ln = new Set([ `t05`, `t06` ]), Rn = new Set([ `t07` ]), zn = new Set([ `t08`, `t15`, `t16`, `t19`, `t11`, `t20` ]);

function Bn(e) {
    let t = 2166136261;
    for (let n = 0; n < e.length; n++) t = Math.imul(t ^ e.charCodeAt(n), 16777619);
    return t >>> 0;
}

function Vn(e) {
    if (!e) return !1;
    if (e.healPercent) return !0;
    let t = e.effect ?? ``;
    return t.endsWith(`_up`) || t.includes(`heal`) ? !0 : e.category === `status` && e.power <= 0 && !t.endsWith(`_down`) && t !== `burn` && t !== `poison` && t !== `chill`;
}

function Hn(e) {
    let t = Bn(e?.id ?? `none`), n = 180 + t % 520;
    return !e || Vn(e) || e.healPercent ? {
        kind: `buff`,
        lunge: !1,
        seed: t,
        pitch: n
    } : Nn.has(e.type) ? {
        kind: `fire`,
        lunge: !1,
        seed: t,
        pitch: n
    } : Pn.has(e.type) ? {
        kind: `water`,
        lunge: !1,
        seed: t,
        pitch: n
    } : Fn.has(e.type) ? {
        kind: `grass`,
        lunge: !1,
        seed: t,
        pitch: n
    } : In.has(e.type) ? {
        kind: `metal`,
        lunge: e.category === `physical`,
        seed: t,
        pitch: n
    } : Ln.has(e.type) ? {
        kind: `rock`,
        lunge: e.category === `physical`,
        seed: t,
        pitch: n
    } : Rn.has(e.type) ? {
        kind: `sound`,
        lunge: !1,
        seed: t,
        pitch: n
    } : zn.has(e.type) ? {
        kind: `mystic`,
        lunge: !1,
        seed: t,
        pitch: n
    } : e.category === `physical` ? {
        kind: `melee`,
        lunge: !0,
        seed: t,
        pitch: n
    } : {
        kind: `mystic`,
        lunge: !1,
        seed: t,
        pitch: n
    };
}

function Un(e, t) {
    let n = Math.sin(e * 1e-4 + t * 12.9898) * 43758.5453;
    return n - Math.floor(n);
}

function Wn(e, t, n, r) {
    let i = Math.max(0, Math.min(1, t.t)), a = i < .15 ? i / .15 : 1 - Math.max(0, (i - .72) / .28);
    e.save(), e.globalAlpha = Math.max(0, a), i < .28 && Gn(e, n, i / .28, t.kind, t.seed), 
    t.kind === `buff` ? tr(e, n, i, t.seed) : t.kind === `fire` ? Xn(e, n, r, i, t.seed) : t.kind === `water` ? Zn(e, n, r, i, t.seed) : t.kind === `grass` ? Qn(e, n, r, i, t.seed) : t.kind === `metal` ? $n(e, n, r, i, t.seed) : t.kind === `rock` ? qn(e, n, r, i, t.seed) : t.kind === `sound` ? Jn(e, n, r, i, t.seed) : t.kind === `mystic` ? er(e, r, i, t.seed) : Yn(e, n, r, i, t.seed), 
    i > .72 && Kn(e, r, (i - .72) / .28, t.kind), e.restore();
}

function Gn(e, t, n, r, i) {
    let a = r === `fire` ? `#ffb15a` : r === `water` ? `#8ed4ea` : r === `grass` ? `#b7e38a` : r === `rock` ? `#cbb892` : r === `sound` ? `#d7f4ff` : `#ffe7a8`;
    e.save(), e.globalAlpha = .25 + n * .45, e.strokeStyle = a, e.lineWidth = 2.4, e.beginPath(), 
    e.arc(t.x, t.y, 16 + n * 22, 0, Math.PI * 2), e.stroke(), e.fillStyle = a, e.beginPath(), 
    e.arc(t.x + Math.sin(i) * 4, t.y - 8, 4 + n * 5, 0, Math.PI * 2), e.fill(), e.restore();
}

function Kn(e, t, n, r) {
    let i = Math.max(0, Math.min(1, n));
    e.save(), e.globalAlpha = 1 - i, e.strokeStyle = r === `fire` ? `#ff8a4a` : r === `water` ? `#bfe9ff` : r === `grass` ? `#8fbf62` : `#fff4d2`, 
    e.lineWidth = 3, e.beginPath(), e.arc(t.x, t.y, 10 + i * 36, 0, Math.PI * 2), e.stroke(), 
    e.restore();
}

function qn(e, t, n, r, i) {
    let a = Math.min(1, r * 1.25), o = t.x + (n.x - t.x) * a, s = t.y + (n.y - t.y) * a - Math.sin(a * Math.PI) * 42;
    if (e.fillStyle = i % 2 ? `#b08968` : `#8d6b4a`, e.beginPath(), e.moveTo(o, s - 12), 
    e.lineTo(o + 14, s - 2), e.lineTo(o + 8, s + 12), e.lineTo(o - 12, s + 8), e.closePath(), 
    e.fill(), r > .55) {
        let t = (r - .55) / .45;
        for (let r = 0; r < 8; r++) e.fillStyle = r % 2 ? `#cbb892` : `#8d6b4a`, e.fillRect(n.x - 28 + r * 8, n.y + 16 - t * 18, 5, 5);
    }
}

function Jn(e, t, n, r, i) {
    e.strokeStyle = i % 2 ? `#d7f4ff` : `#f4efe4`, e.lineWidth = 2.2;
    for (let i = 0; i < 4; i++) {
        let a = Math.min(1, r * 1.15 - i * .08);
        if (a <= 0) continue;
        let o = t.x + (n.x - t.x) * a, s = t.y + (n.y - t.y) * a;
        e.beginPath(), e.arc(o, s, 8 + i * 7 + a * 10, -.8, .8), e.stroke();
    }
}

function Yn(e, t, n, r, i) {
    let a = i % 3;
    if (e.strokeStyle = a === 1 ? `#f4efe4` : `#ffe7a8`, e.lineWidth = 3.2, e.lineCap = `round`, 
    a === 0) e.beginPath(), e.arc(n.x, n.y, 28 + r * 36, -.9, .7), e.stroke(); else if (a === 1) for (let t = 0; t < 3; t++) e.beginPath(), 
    e.moveTo(n.x - 26 + t * 10, n.y - 30), e.lineTo(n.x - 8 + t * 10, n.y + 28), e.stroke(); else e.fillStyle = `#fff6d2`, 
    e.beginPath(), e.moveTo(n.x - 8, n.y), e.lineTo(n.x + 34, n.y - 8), e.lineTo(n.x + 10, n.y + 10), 
    e.closePath(), e.fill();
    e.globalAlpha *= .35, e.fillStyle = `#fff8ea`, e.beginPath(), e.ellipse(t.x + (n.x - t.x) * r * .35, t.y, 18, 28, 0, 0, Math.PI * 2), 
    e.fill();
}

function Xn(e, t, n, r, i) {
    let a = t.x + (n.x - t.x) * Math.min(1, r * 1.35), o = t.y + (n.y - t.y) * Math.min(1, r * 1.35) - Math.sin(r * Math.PI) * 36, s = r * Math.PI * (4 + i % 3);
    for (let t = 0; t < 7; t++) {
        let n = s + t * .9;
        e.fillStyle = t % 2 ? `#ffb15a` : `#e25b3a`, e.beginPath(), e.arc(a + Math.cos(n) * (10 + t), o + Math.sin(n) * (8 + t * .6), 7 - t * .5, 0, Math.PI * 2), 
        e.fill();
    }
    if (r > .45) {
        let t = (r - .45) / .55, i = e.createLinearGradient(n.x, n.y + 40, n.x, n.y - 90);
        i.addColorStop(0, `rgba(226, 91, 58, 0)`), i.addColorStop(.4, `rgba(255, 140, 60, 0.55)`), 
        i.addColorStop(1, `rgba(255, 230, 160, 0)`), e.fillStyle = i, e.fillRect(n.x - 18, n.y - 90 * t, 36, 130 * t);
        for (let r = 0; r < 12; r++) {
            let i = Math.PI * 2 * r / 12 + t;
            e.fillStyle = `#ffd27a`, e.beginPath(), e.arc(n.x + Math.cos(i) * (20 + t * 46), n.y + Math.sin(i) * (10 + t * 16), 3.2, 0, Math.PI * 2), 
            e.fill();
        }
    }
}

function Zn(e, t, n, r, i) {
    let a = t.x + (n.x - t.x) * Math.min(1, r * 1.25), o = t.y + (n.y - t.y) * Math.min(1, r * 1.25) - Math.sin(r * Math.PI) * 48;
    if (e.strokeStyle = `#8ed4ea`, e.fillStyle = `rgba(90, 180, 214, 0.75)`, e.beginPath(), 
    e.ellipse(a, o, 16, 10, -.4, 0, Math.PI * 2), e.fill(), r > .4) {
        let t = (r - .4) / .6;
        e.fillStyle = `rgba(120, 200, 226, 0.45)`, e.fillRect(n.x - 14, n.y - 80 * t, 28, 100 * t);
        for (let r = 0; r < 10; r++) {
            let a = n.x + (Un(i, r) - .5) * 90, o = n.y - t * 50 + Un(i, r + 9) * 30;
            e.beginPath(), e.arc(a, o, 2.4 + Un(i, r + 3) * 2, 0, Math.PI * 2), e.fill();
        }
        e.strokeStyle = `rgba(180, 230, 245, 0.8)`, e.lineWidth = 2;
        for (let r = 0; r < 3; r++) e.beginPath(), e.ellipse(n.x, n.y + 36, 24 + r * 16 + t * 18, 8 + r * 3, 0, 0, Math.PI * 2), 
        e.stroke();
    }
}

function Qn(e, t, n, r, i) {
    for (let a = 0; a < 9; a++) {
        let o = Math.min(1, r * 1.2 + a * .03), s = t.x + (n.x - t.x) * o + Math.sin(o * 10 + a) * 18, c = t.y + (n.y - t.y) * o + Math.cos(o * 8 + a) * 12;
        e.fillStyle = a % 2 ? `#7dca62` : `#d7f0a4`, e.beginPath(), e.ellipse(s, c, 9, 4, o * 4 + i * .001, 0, Math.PI * 2), 
        e.fill();
    }
    if (r > .5) for (let t = 0; t < 6; t++) {
        let i = Math.PI * 2 * t / 6 + r;
        e.fillStyle = `#b7e38a`, e.beginPath(), e.ellipse(n.x + Math.cos(i) * 22, n.y + Math.sin(i) * 14, 10, 5, i, 0, Math.PI * 2), 
        e.fill();
    }
}

function $n(e, t, n, r, i) {
    e.strokeStyle = `#f3e2b0`, e.lineWidth = 4, e.beginPath(), e.moveTo(n.x - 40, n.y + 28 - r * 10), 
    e.lineTo(n.x + 46, n.y - 34 + r * 8), e.stroke(), e.strokeStyle = `#fff8ea`, e.lineWidth = 1.6, 
    e.stroke();
    for (let a = 0; a < 5; a++) {
        let o = Math.min(1, r * 1.3 - a * .06);
        if (o <= 0) continue;
        let s = t.x + (n.x - t.x) * o, c = t.y + (n.y - t.y) * o + (a - 2) * 8;
        e.fillStyle = i % 2 ? `#e2b143` : `#f7f1e6`, e.beginPath(), e.moveTo(s, c), e.lineTo(s + 16, c - 4), 
        e.lineTo(s + 4, c + 5), e.closePath(), e.fill();
    }
}

function er(e, t, n, r) {
    e.strokeStyle = r % 2 ? `#c9a0e8` : `#8ec6d8`, e.lineWidth = 2.2;
    for (let r = 0; r < 4; r++) e.beginPath(), e.arc(t.x, t.y, 16 + r * 14 + n * 28, 0, Math.PI * 2), 
    e.stroke();
    for (let r = 0; r < 8; r++) {
        let i = Math.PI * 2 * r / 8 + n * 3;
        e.fillStyle = `#efe6ff`, e.beginPath(), e.arc(t.x + Math.cos(i) * (30 + n * 24), t.y + Math.sin(i) * (18 + n * 14), 3, 0, Math.PI * 2), 
        e.fill();
    }
}

function tr(e, t, n, r) {
    let i = e.createLinearGradient(t.x, t.y + 50, t.x, t.y - 110), a = r % 2 == 0;
    i.addColorStop(0, a ? `rgba(212, 176, 106, 0)` : `rgba(90, 170, 110, 0)`), i.addColorStop(.45, a ? `rgba(244, 214, 140, 0.55)` : `rgba(140, 210, 150, 0.5)`), 
    i.addColorStop(1, `rgba(255, 250, 230, 0)`), e.fillStyle = i, e.fillRect(t.x - 22, t.y - 110 * n, 44, 160 * n);
    for (let r = 0; r < 10; r++) {
        let i = t.y + 30 - (n * 140 + r * 16) % 150, o = t.x + Math.sin(r + n * 6) * 16;
        e.fillStyle = a ? `#ffe7a8` : `#d4f0c8`, e.font = `600 16px Cubic11, "WenQuanYi Micro Hei", sans-serif`, 
        e.fillText(r % 2 ? `✦` : `✧`, o, i);
    }
}

var nr = 56;

function rr(e, t) {
    if (t?.ambient) return t.ambient;
    let n = e[0] ?? ``;
    return n === `t01` || n === `t18` ? `ember` : n === `t03` ? `drop` : n === `t02` || n === `t08` ? `leaf` : n === `t04` ? `arc` : n === `t05` || n === `t06` ? `dust` : n === `t07` || n === `t12` ? `ribbon` : n === `t09` || n === `t17` ? `frost` : `mote`;
}

function ir(e, t, n, r = 0) {
    let i = Math.sin(n / t.breathMs * Math.PI * 2 + r), a = Math.sin(n / (t.breathMs * 1.65) * Math.PI * 2 + r * .5), o = (n + r * 160) % t.breathMs / t.breathMs, s = e => Math.max(-2.8, Math.min(2.8, e));
    if (e === `winged` || e === `mist`) {
        let e = s(i * 2.6);
        return {
            x: a * Math.min(1.2, t.weightShift),
            y: e,
            rot: a * .03 + i * .012,
            sx: 1,
            sy: 1 + i * .016,
            shadow: 1 - e * .03 * t.shadowSync
        };
    }
    if (e === `quadruped`) {
        let e = o > .72 && o < .86 ? Math.sin((o - .72) / .14 * Math.PI) : 0;
        return {
            x: a * Math.min(1, t.weightShift) * .6,
            y: s(i * 2.4 + e * .4),
            rot: a * .016,
            sx: 1 + e * .02,
            sy: 1 + i * .02 - e * .03,
            shadow: 1 + i * .016
        };
    }
    if (e === `heavy`) {
        let e = Math.max(0, i) * 2.2;
        return {
            x: 0,
            y: e,
            rot: 0,
            sx: 1 + i * .01,
            sy: 1 + i * .02,
            shadow: 1.04 + e * .008
        };
    }
    if (e === `plant`) return {
        x: a * Math.min(1.4, t.sway),
        y: s(i * 2.2),
        rot: a * .04,
        sx: 1 + a * .02,
        sy: 1 + i * .018,
        shadow: 1
    };
    let c = o > .8 && o < .9 ? Math.sin((o - .8) / .1 * Math.PI) : 0, l = o > .22 && o < .34 ? Math.sin((o - .22) / .12 * Math.PI) : 0;
    return {
        x: a * .6,
        y: s(i * 2.5 - c * .4),
        rot: l * .04,
        sx: 1,
        sy: 1 + c * .02,
        shadow: 1 - c * .04
    };
}

function ar(e, t) {
    let n = Hn(e), r = !e || e.category === `status` || e.power <= 0 || !!e.healPercent, i = `shot`;
    r ? i = `buff` : e?.category === `physical` && (t === `winged` || t === `mist`) ? i = `dive` : e?.category === `physical` && (i = `pounce`);
    let a = t === `heavy`;
    return {
        style: i,
        kind: n.kind,
        windupMs: i === `buff` ? 260 : a ? 340 : 280,
        travelMs: i === `pounce` || i === `dive` ? 300 : i === `buff` ? 220 : 340,
        hitstopMs: nr,
        impactMs: 420,
        seed: n.seed,
        pitch: n.pitch
    };
}

function or(e, t, n, r) {
    let i = r === 0 ? 1 : -1, a = Math.max(0, Math.min(1, n)), o = a * a * (3 - 2 * a);
    if (t === `windup`) {
        let t = e === `dive` ? -12 : e === `pounce` ? -18 : -7, n = e === `dive` ? -16 * o : e === `pounce` ? 7 * o : 0;
        return {
            x: i * t * o,
            y: n,
            rot: i * -.07 * o,
            sx: 1 + o * .035,
            sy: 1 - o * .045,
            shadow: 1
        };
    }
    if (t === `travel`) {
        let t = e === `dive` ? 78 : e === `pounce` ? 64 : 12, n = e === `pounce` || e === `dive` ? Math.sin(o * Math.PI) * (e === `dive` ? 26 : 16) : 0;
        return {
            x: i * t * o,
            y: -n,
            rot: i * .05 * Math.sin(o * Math.PI),
            sx: 1,
            sy: 1,
            shadow: .92
        };
    }
    if (t === `hitstop`) return {
        x: i * (e === `shot` || e === `buff` ? 10 : 54),
        y: 0,
        rot: 0,
        sx: 1.02,
        sy: .98,
        shadow: 1
    };
    let s = 1 - o, c = Math.sin(a * Math.PI) * 4;
    return {
        x: i * (8 * s - c),
        y: -c * .35,
        rot: 0,
        sx: 1,
        sy: 1,
        shadow: 1
    };
}

function sr(e, t, n, r, i, a) {
    e.save();
    for (let o = 0; o < 7; o++) {
        let s = i / 700 + o * .9 + a * .01, c = n + Math.cos(s) * (28 + o % 3 * 8), l = r + Math.sin(s * 1.3) * 16 - (i / 30 + o * 11) % 26;
        e.globalAlpha = .28 + o % 3 * .08, t === `ember` ? (e.fillStyle = o % 2 ? `#ffb15a` : `#ff6a32`, 
        e.beginPath(), e.arc(c, l - 8, 1.6, 0, Math.PI * 2), e.fill()) : t === `drop` ? (e.fillStyle = `#bfe9ff`, 
        e.beginPath(), e.ellipse(c, r + 18 + o % 3, 1.5, 2.4, 0, 0, Math.PI * 2), e.fill()) : t === `leaf` ? (e.fillStyle = o % 2 ? `#8fbf62` : `#d7e7a0`, 
        e.beginPath(), e.ellipse(c, l, 3.2, 1.3, s, 0, Math.PI * 2), e.fill()) : t === `arc` ? (e.strokeStyle = `#f4f0a8`, 
        e.lineWidth = 1.1, e.beginPath(), e.moveTo(c, l), e.lineTo(c + 5, l - 4), e.lineTo(c + 2, l - 8), 
        e.stroke()) : t === `dust` ? (e.fillStyle = `#cbb892`, e.fillRect(c, r + 22, 1.6, 1.6)) : t === `ribbon` ? (e.strokeStyle = `rgba(230, 244, 255, 0.7)`, 
        e.lineWidth = 1.2, e.beginPath(), e.moveTo(c - 8, l), e.quadraticCurveTo(c, l - 6, c + 8, l + 2), 
        e.stroke()) : t === `frost` ? (e.fillStyle = `#e7f6ff`, e.fillRect(c, l, 2, 2)) : (e.fillStyle = `#fff4d2`, 
        e.beginPath(), e.arc(c, l, 1.3, 0, Math.PI * 2), e.fill());
    }
    e.restore();
}

function cr(e, t, n, r, i, a) {
    let o = Math.max(0, Math.min(1, i));
    if (e.save(), e.globalAlpha = 1 - o, t === `fire`) for (let t = 0; t < 10; t++) {
        let i = t / 10 * Math.PI * 2 + a;
        e.fillStyle = t % 2 ? `#ffb15a` : `#ff5a32`, e.beginPath(), e.arc(n + Math.cos(i) * o * 46, r + Math.sin(i) * o * 28 - o * 12, 3.2, 0, Math.PI * 2), 
        e.fill();
    } else if (t === `water`) e.strokeStyle = `#bfe9ff`, e.lineWidth = 2, e.beginPath(), 
    e.ellipse(n, r + 16, 16 + o * 40, 6 + o * 10, 0, 0, Math.PI * 2), e.stroke(); else if (t === `grass`) e.strokeStyle = `#8fbf62`, 
    e.lineWidth = 2.4, e.beginPath(), e.moveTo(n - 24, r + 10), e.quadraticCurveTo(n, r - 18 - o * 10, n + 26, r + 8), 
    e.stroke(); else if (t === `rock`) {
        e.fillStyle = `#cbb892`;
        for (let t = 0; t < 8; t++) {
            let i = t / 8 * Math.PI * 2 + a;
            e.fillRect(n + Math.cos(i) * o * 34, r + Math.sin(i) * o * 18, 4, 4);
        }
    } else if (t === `sound`) {
        e.strokeStyle = `#d7f4ff`, e.lineWidth = 2;
        for (let t = 0; t < 3; t++) e.beginPath(), e.arc(n, r, 12 + t * 10 + o * 22, 0, Math.PI * 2), 
        e.stroke();
    } else if (t === `metal` || t === `melee`) {
        e.strokeStyle = `#ffe7a8`, e.lineWidth = 3, e.beginPath(), e.arc(n, r, 12 + o * 34, -.8, .9), 
        e.stroke(), e.fillStyle = `#cbb892`;
        for (let t = 0; t < 6; t++) e.fillRect(n - 18 + t * 7, r + 18 + o * 8, 2, 2);
    } else if (t === `buff`) e.strokeStyle = `#f3e2b0`, e.lineWidth = 2, e.beginPath(), 
    e.arc(n, r, 18 + o * 28, 0, Math.PI * 2), e.stroke(), e.beginPath(), e.arc(n, r, 10 + o * 16, 0, Math.PI * 2), 
    e.stroke(); else {
        e.fillStyle = `#efe7ff`;
        for (let t = 0; t < 8; t++) {
            let i = t * .8 + a;
            e.fillRect(n + Math.cos(i) * o * 30, r + Math.sin(i) * o * 18, 2.2, 2.2);
        }
    }
    e.restore();
}

var lr = `萌伴存放與取出須親自前往各村莊、城市、國家或帝國的育幼院找育幼師辦理`, ur = `萌伴存放與取出仍須親自前往各村莊、城市、國家或帝國的育幼院找育幼師辦理。手機聯絡育幼師只在隊伍已滿又成功捕獲時，用來呼叫專員收運多餘的萌伴。`, dr = [ `近距`, `中距`, `遠距`, `極遠` ], fr = [ `低危`, `中危`, `高危`, `極危` ], pr = {
    "近距": 40,
    "中距": 80,
    "遠距": 140,
    "極遠": 220
}, mr = {
    "低危": 50,
    "中危": 90,
    "高危": 150,
    "極危": 230
};

function hr(e) {
    return !!e && dr.includes(e);
}

function gr(e) {
    return !!e && fr.includes(e);
}

function _r(e, t) {
    let n = pr[e], r = mr[t];
    return {
        base: 60,
        distanceFee: n,
        dangerFee: r,
        total: 60 + n + r
    };
}

function vr(e) {
    let t = hr(e.distanceTier) ? e.distanceTier : `近距`, n = gr(e.dangerTier) ? e.dangerTier : `低危`;
    return {
        areaName: e.name,
        nurseryName: e.nearestNurseryName || `最近育幼院`,
        distanceTier: t,
        dangerTier: n,
        fee: _r(t, n)
    };
}

function yr() {
    let e = [];
    for (let t of dr) for (let n of fr) e.push({
        distanceTier: t,
        dangerTier: n,
        fee: _r(t, n)
    });
    return e;
}

function br(e, t) {
    return e.party.filter(e => !e.isEgg).length < t && e.party.length < t;
}

function xr(e) {
    return [ ...e.party, ...e.box, ...e.daycare, ...e.daycareEgg ? [ e.daycareEgg ] : [], ...e.pendingOverflow ? [ e.pendingOverflow ] : [] ];
}

function Sr(e, t) {
    return e.shells >= t;
}

function Cr(e, t) {
    let n = e.party.findIndex(e => e.uid === t);
    if (n < 0) return null;
    let [r] = e.party.splice(n, 1);
    return e.follower = 0, e.riding = !1, r ?? null;
}

function wr(e, t, n) {
    if (!n) return {
        ok: !1,
        text: lr
    };
    if (e.party.length < 2) return {
        ok: !1,
        text: `隊伍至少留一位`
    };
    let r = Cr(e, t);
    return r ? (e.box.push(r), {
        ok: !0,
        text: `已把萌伴寄放在育幼院`
    }) : {
        ok: !1,
        text: `這隻萌伴不在隊伍裡`
    };
}

function Tr(e, t, n, r) {
    if (!n) return {
        ok: !1,
        text: lr
    };
    if (!br(e, r)) return {
        ok: !1,
        text: `隊伍滿了`
    };
    let i = e.box.findIndex(e => e.uid === t);
    if (i < 0) return {
        ok: !1,
        text: `育幼院裡沒有這隻萌伴`
    };
    let [a] = e.box.splice(i, 1);
    return a ? (e.party.push(a), {
        ok: !0,
        text: `已從育幼院取出萌伴`
    }) : {
        ok: !1,
        text: `育幼院裡沒有這隻萌伴`
    };
}

function Er(e, t) {
    e.pendingOverflow = t;
}

function Dr(e, t, n, r) {
    let i = e.pendingOverflow;
    if (!i) return {
        ok: !1,
        text: `目前沒有需要代運的萌伴`
    };
    if (!Sr(e, n)) return {
        ok: !1,
        text: `金幣不足`
    };
    if (t === i.uid) return e.shells -= n, e.box.push(i), e.pendingOverflow = void 0, 
    {
        ok: !0,
        text: `已付代運費，新捕獲的萌伴送往育幼院寄放`
    };
    if (!e.party.some(e => e.uid === t)) return {
        ok: !1,
        text: `請從七隻萌伴裡選一隻交給育幼師`
    };
    if (e.party.length < 2) return {
        ok: !1,
        text: `隊伍至少留一位`
    };
    let a = Cr(e, t);
    return a ? (e.shells -= n, e.box.push(a), e.party.push(i), e.pendingOverflow = void 0, 
    e.party.length > r ? (e.party = e.party.filter(e => e.uid !== i.uid), e.party.push(a), 
    e.box = e.box.filter(e => e.uid !== a.uid), e.shells += n, e.pendingOverflow = i, 
    {
        ok: !1,
        text: `隊伍沒有空位`
    }) : {
        ok: !0,
        text: `已付代運費，選中的萌伴送往育幼院，新捕獲的萌伴加入隊伍`
    }) : {
        ok: !1,
        text: `請從七隻萌伴裡選一隻交給育幼師`
    };
}

function Or(e) {
    return e.pendingOverflow ? (e.pendingOverflow = void 0, {
        ok: !0,
        text: `已放棄收編，當場放生`
    }) : {
        ok: !1,
        text: `目前沒有需要放生的萌伴`
    };
}

function kr(e) {
    return `基礎出勤費 ${e.base} ＋ 距離加費 ${e.distanceFee} ＋ 危險程度加給 ${e.dangerFee} ＝ 合計代運費 ${e.total}`;
}

var Ar = [ `hp`, `patk`, `pdef`, `satk`, `sdef`, `spe` ];

function jr(e, t, n) {
    let r = n.speciesById.get(e);
    if (!r) return [];
    let i = [];
    for (let e of r.learnset) e.level <= t && n.moveById.has(e.move) && !i.includes(e.move) && i.push(e.move);
    if (!i.length) {
        let e = n.learnPlans[r.types[0]] ?? [];
        for (let r of e) r.level <= t && n.moveById.has(r.move) && !i.includes(r.move) && i.push(r.move);
    }
    return i;
}

function Mr(e) {
    return e.slice(-4);
}

function Nr(e, t) {
    if (e.isEgg) return;
    let n = jr(e.speciesId, e.level, t), r = [ ...e.learnedSkillIds ?? [] ].filter(e => t.moveById.has(e));
    for (let e of n) r.includes(e) || r.push(e);
    for (let n of e.moves ?? []) t.moveById.has(n) && !r.includes(n) && r.push(n);
    e.learnedSkillIds = r;
    let i = (e.equippedSkillIds?.length ? e.equippedSkillIds : e.moves ?? []).filter(e => r.includes(e)), a = (i.length ? i : Mr(r)).slice(0, 4);
    e.equippedSkillIds = a.length ? a : Mr(r).slice(0, 4), e.moves = e.equippedSkillIds.slice();
}

function Pr(e, t) {
    for (let n of [ ...e.party, ...e.box, ...e.daycare, ...e.daycareEgg ? [ e.daycareEgg ] : [], ...e.pendingOverflow ? [ e.pendingOverflow ] : [] ]) Nr(n, t);
}

function Fr(e, t, n) {
    Nr(e, t);
    let r = [], i = [], a = t.speciesById.get(e.speciesId)?.learnset ?? [];
    for (let o of a) o.level <= n || o.level > e.level || !t.moveById.has(o.move) || (e.learnedSkillIds.includes(o.move) || e.learnedSkillIds.push(o.move), 
    e.equippedSkillIds.includes(o.move) || (e.equippedSkillIds.length < 4 ? (e.equippedSkillIds.push(o.move), 
    r.push(o.move)) : i.push({
        uid: e.uid,
        moveId: o.move,
        level: o.level
    })));
    return e.moves = e.equippedSkillIds.slice(), {
        auto: r,
        offers: i
    };
}

function Ir(e, t, n) {
    let r = e.equippedSkillIds ?? e.moves;
    return !e.learnedSkillIds?.includes(t) || n < 0 || n >= r.length ? !1 : (r[n] = t, 
    e.equippedSkillIds = r.slice(0, 4), e.moves = e.equippedSkillIds.slice(), !0);
}

function Lr(e, t) {
    if (!e.learnedSkillIds?.includes(t)) return `unknown`;
    let n = [ ...e.equippedSkillIds ?? e.moves ], r = n.indexOf(t);
    return r >= 0 ? n.length <= 1 ? `last` : (n.splice(r, 1), e.equippedSkillIds = n, 
    e.moves = n.slice(), `off`) : n.length >= 4 ? `full` : (n.push(t), e.equippedSkillIds = n, 
    e.moves = n.slice(), `on`);
}

function Rr(e) {
    let t = [ ...e.learnedSkillIds ?? e.moves ?? [] ], n = [ ...e.equippedSkillIds ?? e.moves ?? [] ].filter(e => t.includes(e)), r = t.filter(e => !n.includes(e));
    return [ ...n, ...r ];
}

function zr(e, t) {
    let n = t.moveById.get(e);
    if (!n) return {
        name: e,
        type: ``,
        kind: ``,
        power: 0,
        desc: ``
    };
    let r = t.typeById.get(n.type)?.name ?? ``, i = n.category === `physical` ? `物理` : n.category === `special` ? `特殊` : `變化`, a = n.desc || (n.power > 0 ? `對對手造成傷害。` : `改變戰況。`);
    return {
        name: n.name,
        type: r,
        kind: i,
        power: n.power,
        desc: a
    };
}

function Br(e, t) {
    let n = t.moveById.get(e);
    if (!n) return ``;
    let r = t.typeById.get(n.type)?.name ?? ``, i = n.category === `physical` ? `物理` : n.category === `special` ? `特殊` : `變化`, a = n.desc || (n.power > 0 ? `對對手造成傷害。` : `改變戰況。`);
    return `${n.name}　${r}　${i}　威力 ${n.power}　${a}`;
}

function Vr(e, t) {
    let n = e.speciesById.get(t.speciesId);
    if (!n) throw Error(`unknown species ` + t.speciesId);
    return n;
}

function Hr(e, t, n = []) {
    let r = Vr(t, e), i = t.personalityById.get(e.personalityId), a = e.traitIds.map(e => t.traitById.get(e)).filter(e => !!e), o = e.heldItemId ? t.itemById.get(e.heldItemId) : void 0, s = {};
    for (let c of Ar) {
        let l = r.base[c] + (e.iv[c] ?? 0), u = c === `hp` ? Math.floor(l * e.level / t.rules.hpDiv) + e.level + t.rules.hpFlat : Math.floor(l * e.level / t.rules.otherDiv) + t.rules.otherFlat, d = i?.statMod[c] ?? 1;
        u = Math.floor(u * d);
        for (let e of a) u = Math.floor(u * (e.statMod?.[c] ?? 1));
        o?.effect.statMod && (u = Math.floor(u * (o.effect.statMod[c] ?? 1)));
        for (let e of n) {
            let n = t.skillById.get(e);
            n?.statMod && (u = Math.floor(u * (n.statMod[c] ?? 1)));
        }
        s[c] = Math.max(1, u);
    }
    return s;
}

function Ur(e, t) {
    return Hr(e, t).hp;
}

var Wr = .05, Gr = .85, Kr = [ 0, .05, .1, .15, .2, .2 ];

function qr(e) {
    return e > 0 ? Math.max(Wr, Math.min(Gr, e)) : 0;
}

function Jr(e, t) {
    return e.hp / Math.max(1, Ur(e, t));
}

function Yr(e, t, n) {
    if (!(n > 0) || !(e > 0)) return 0;
    let r = Math.max(0, Math.min(1, e)), i = t ? .1 : 0;
    return qr((.2 * (1 + 2 * (1 - r)) + i) * n);
}

function Xr(e) {
    return e.tier === `phantom` || e.tier === `demigod` || e.tier === `special_demigod` || e.tier === `small_god` || e.tier === `god1` || e.tier === `god2` || e.tier === `forbidden` || e.tier === `super_forbidden` || e.tier === `final` || e.tier === `special_final` || e.stage >= 3 && !e.evolvesTo ? .25 : e.tier === `special_evo` ? .15 : 0;
}

function Zr(e) {
    return (e.desc ?? ``).includes(`守護`) || (e.epithet ?? ``).includes(`守護`);
}

function Qr(e, t) {
    let n = e.catchPref;
    return n ? n.prefer === t ? .15 : t === `food` || t === `music` ? .08 : 0 : 0;
}

function $r(e) {
    return e >= 3 ? .2 : e === 2 ? .1 : 0;
}

function ei(e) {
    return Kr[Math.max(0, Math.min(Kr.length - 1, Math.floor(e)))] ?? 0;
}

function ti(e) {
    return e.guardian || !(e.cageMult > 0) ? 0 : qr(.2 * e.cageMult + ei(e.reputationRank) + $r(e.hits) + e.favor - e.rarity);
}

function ni(e, t, n, r) {
    let i = r.speciesById.get(e.speciesId);
    return !i || i.catchRate <= 0 || t <= 0 || e.hp <= 0 ? 0 : Yr(Jr(e, r), n, t);
}

function ri(e, t, n, r, i, a = 1) {
    let o = i.speciesById.get(e.speciesId);
    return !o || o.catchRate <= 0 || e.hp <= 0 ? 0 : ti({
        cageMult: a,
        reputationRank: r > 1 ? 0 : r <= .2 && r > 0 && !Number.isInteger(r) ? Math.round(r / .05) : r,
        hits: n,
        favor: Qr(o, t),
        rarity: Xr(o),
        guardian: Zr(o)
    });
}

function ii(e, t, n) {
    return e + `:` + t + `:` + n;
}

function ai(e, t) {
    return e.catchTries?.[t] ?? 0;
}

function oi(e, t) {
    e.catchTries ??= {};
    let n = (e.catchTries[t] ?? 0) + 1;
    return e.catchTries[t] = n, n;
}

function si(e, t) {
    return e.bondTries?.[t] ?? 0;
}

function ci(e, t) {
    e.bondTries ??= {};
    let n = (e.bondTries[t] ?? 0) + 1;
    return e.bondTries[t] = n, n;
}

function li(e, t, n, r) {
    return e.settledEncounters ??= [], e.settledEncounters.includes(t) || e.pendingOverflow ? !1 : xr(e).some(e => (e.instanceId || e.uid) === (n.instanceId || n.uid)) ? (e.settledEncounters.push(t), 
    !1) : (e.settledEncounters.push(t), br(e, r) ? e.party.push(n) : Er(e, n), !0);
}

function ui(e, t) {
    return e.items.find(e => e.name === t)?.id;
}

function di(e) {
    return e.kind === `wild` ? e.itemId && e.db && !(e.db.itemById.get(e.itemId)?.effect.catchPower ?? 0) ? `這不是收服道具` : (e.itemCount ?? 1) <= 0 ? `沒有可用的收服道具` : (e.foeHp ?? 1) <= 0 ? `對方已經倒下，不能收服` : (e.catchTries ?? 0) >= 3 ? `這隻野生萌伴已經試過三次，不能再收服` : `` : `人物對戰不能收服`;
}

function fi(e) {
    return e.kind === `wild` ? (e.foeHp ?? 1) <= 0 ? `對方已經倒下，不能溝通` : (e.bondTries ?? 0) >= 3 ? `這隻野生萌伴的聲望溝通已經試過三次` : `` : `人物對戰不能溝通`;
}

function pi(e, t, n, r) {
    let i = e.sides[1].party[e.sides[1].active];
    return di({
        kind: e.kind,
        itemId: t,
        itemCount: n,
        catchTries: e.catchTries ?? 0,
        foeHp: i?.mon.hp ?? 0,
        db: r
    });
}

function mi(e, t = !1) {
    return t ? `劇情` : e === `win0` ? `勝利` : e === `win1` ? `全滅` : e === `forfeit0` || e === `forfeit1` ? `認輸` : e === `fled` ? `逃跑` : e === `caught` ? `收服` : `劇情`;
}

function hi(e) {
    return e === `勝利` ? `戰鬥勝利` : e === `全滅` ? `隊伍全滅` : e === `認輸` ? `你已認輸` : e === `逃跑` ? `順利脫身` : e === `收服` ? `收服完成` : `劇情結束`;
}

function gi(e) {
    return [ `你已認輸，戰鬥結束。`, e.aliveNames.length ? `仍可戰鬥的夥伴：` + e.aliveNames.join(`、`) + `。` : `這次沒有繼續出戰。`, `認輸後會返回` + e.healName + `休息，仍有夥伴可以繼續同行。` ];
}

function _i(e) {
    return [ `戰敗原因：` + (e.trainerName ? `敗給` + e.trainerName : `野生對戰落敗`) + `，出戰萌伴生命耗盡。`, `畫面即將淡出，回到最近治療點` + e.healName + `恢復。` ];
}

function vi(e, t) {
    return !t || e.has(t) ? !1 : (e.add(t), !0);
}

function yi(e, t) {
    let n = t.filter(Boolean);
    return {
        path: e,
        title: hi(e),
        summary: n[0] ?? hi(e),
        details: n
    };
}

function bi(e) {
    let t = Math.max(1, e.tile), n = e.x * t + t / 2, r = e.y * t + e.footPx, i = r - e.headPx, a = n - e.viewW / 2, o = e.y * t + t / 2 - e.viewH / 2, s = Math.max(0, e.pad ?? 0), c = Math.min(0, e.worldW - e.viewW) - s, l = Math.max(0, e.worldW - e.viewW) + s, u = Math.min(0, e.worldH - e.viewH) - s, d = Math.max(0, e.worldH - e.viewH) + s;
    a = Math.max(c, Math.min(l, a)), o = Math.max(u, Math.min(d, o)), i - o < e.topSafe && (o = i - e.topSafe);
    let f = r - o, p = e.viewH - e.bottomSafe;
    if (f > p && (o = r - p), e.radar) {
        let s = n - a, c = e.y * t - o + t * .55;
        s > e.radar.x - 18 && (a = n - (e.radar.x - 28)), c < e.radar.y + e.radar.h + 12 && (o = e.y * t + t * .55 - (e.radar.y + e.radar.h + 20)), 
        i - o < e.topSafe && (o = i - e.topSafe), r - o > p && (o = r - p);
    }
    return s > 0 && (a = Math.max(c, Math.min(l, a)), o = Math.max(u, Math.min(d, o))), 
    {
        x: a,
        y: o
    };
}

function xi(e) {
    return e.heroX < e.railX + e.railW && e.heroX + e.heroW > e.railX && e.heroY < e.railY + e.railH && e.heroY + e.heroH > e.railY;
}

var Si = new Set([ `.`, `g`, `r`, `s`, `f`, `e` ]), Ci = new Set([ `,`, `<`, `>`, `^`, `+`, `p`, `D` ]);

function wi(e, t) {
    return e === `=` ? `bridge` : e === `~` || e === `W` || e === `u` ? `water` : e === `v` ? `dirt` : Si.has(e) ? `grass` : Ci.has(e) && t === `town` ? `stone` : `dirt`;
}

function Ti(e, t, n = 280) {
    return t - e >= n;
}

function Ei(e, t, n, r) {
    let i = Math.sin(r / 2800 * Math.PI * 2);
    if (t) {
        let t = Math.sin(n * Math.PI * 2), r = Math.abs(t);
        if (e === `winged` || e === `mist`) return {
            x: t * 1.1,
            y: -r * 8.2,
            rot: t * .05,
            shadow: 1 - r * .28
        };
        if (e === `plant`) {
            let e = Math.sin(n * Math.PI * 4);
            return {
                x: e * 2.4,
                y: -Math.abs(e) * 2.2,
                rot: e * .1,
                shadow: 1 - Math.abs(e) * .08
            };
        }
        if (e === `nimble` || e === `quadruped`) return {
            x: t * 2.6,
            y: -r * 3.4,
            rot: t * .04,
            shadow: 1 - r * .08
        };
        let i = e === `heavy` ? 3.2 : 5.6;
        return {
            x: t * 1.6,
            y: -r * i,
            rot: t * .08,
            shadow: 1 - r * .16
        };
    }
    if (e === `winged` || e === `mist`) {
        let e = Math.sin(r / 420) * 3.2;
        return {
            x: i * 1.4,
            y: e,
            rot: i * .05,
            shadow: .82 + e * .03
        };
    }
    if (e === `heavy`) return {
        x: 0,
        y: i * .8,
        rot: 0,
        shadow: 1.08
    };
    if (e === `plant`) {
        let e = Math.max(0, i) * .4;
        return {
            x: i * 1.8,
            y: -e * 4.5,
            rot: i * .08,
            shadow: 1 - e * .08
        };
    }
    return e === `nimble` ? {
        x: 0,
        y: i * .6,
        rot: i * .04,
        shadow: 1
    } : {
        x: i * .8,
        y: i * 1.5,
        rot: i * .03,
        shadow: 1
    };
}

function Di(e, t) {
    if (e === `=`) return `bridge`;
    if (e === `~` || e === `W` || e === `u`) return `water`;
    if (e === `r` || e === `g`) return `tall`;
    let n = wi(e, t);
    return n === `stone` ? `stone` : n === `grass` ? `short` : n === `dirt` ? `dirt` : `other`;
}

function Oi(e, t) {
    let n = Di(e, t);
    return n === `bridge` || n === `stone` ? `none` : n === `water` ? `splash` : n === `tall` ? `leaf` : n === `dirt` ? `print` : `dust`;
}

function ki() {
    return 800;
}

function Ai() {
    return 320;
}

function ji(e) {
    return 2 + e % 3;
}

function Mi() {
    return 8;
}

function Ni() {
    return .24;
}

function Pi() {
    return .15;
}

function Fi(e) {
    return e >= .55 ? `容易` : e >= .3 ? `普通` : e >= .15 ? `困難` : `很難`;
}

function Ii(e) {
    return `預估成功率 ` + Math.round(Math.max(0, Math.min(1, e)) * 100) + `％`;
}

function Li(e, t, n, r) {
    let i = Yr(Jr(e, r), t, n), a = [ `生命 ` + Math.round(Jr(e, r) * 100) + `％`, t ? `異常狀態有加成` : `沒有異常狀態`, `籠倍率 ` + n ];
    return {
        chance: i,
        difficulty: Fi(i),
        lines: [ `收服難度：` + Fi(i), Ii(i), `成功率圖形：` + Math.round(i * 100) + `％`, `影響因素：` + a.join(`、`), `失敗會消耗道具，也會消耗回合，對方可能反擊。` ]
    };
}

function Ri(e, t, n, r, i, a = 1) {
    let o = ri(e, t, n, r, i, a), s = i.speciesById.get(e.speciesId), c = [ `聲望 ` + r, `節奏命中 ` + n, `籠倍率 ` + a, s ? `稀有懲罰 ` + Xr(s) : `稀有懲罰 0` ];
    return {
        chance: o,
        difficulty: Fi(o),
        lines: [ `收服難度：` + Fi(o), Ii(o), `成功率圖形：` + Math.round(o * 100) + `％`, `影響因素：` + c.join(`、`), `失敗會消耗溝通次數` + (t === `food` ? `與溝通誘餌食物` : ``) + `，也會消耗回合，對方可能反擊。` ]
    };
}

function zi(e, t) {
    let n = [ ...e.trim() ].filter(e => /[\u4e00-\u9fff]/.test(e));
    return n.length ? n.slice(0, 8).join(``) : t;
}

function Bi(e) {
    return Math.round(Math.max(0, Math.min(1, e)) * 100);
}

function Vi(e) {
    let t = Bi(e);
    return `<div class="chancebar" role="img" aria-label="成功率 ${t}％"><i style="width:${t}%"></i><b>${t}％</b></div>`;
}

function Hi(e) {
    return [ `成功率主表`, `放籠預估 ` + Bi(e.cageChance) + `％　收服夾剩餘 ` + e.clip, `聲望溝通預估 ` + Bi(e.bondChance) + `％　溝通誘餌食物剩餘 ` + e.food + `　剩餘 ` + Math.max(0, 3 - e.tries) + ` 次`, `回復餐便當剩餘 ` + e.bento + `　便當只用來補生命，不能當溝通誘餌。` ];
}

function Ui(e, t = !0) {
    return e > 0 ? `目前有溝通誘餌食物，可以選食物溝通。` : t ? `溝通誘餌食物為 0。食物溝通不可用，仍可用音樂溝通。回復餐便當不能代替誘餌。` : `溝通誘餌食物為 0，且目前不能溝通。`;
}

function Wi(e) {
    return [ `這次消耗：` + e.tool, `剩餘工具：` + e.left, `剩餘次數：` + e.triesLeft, `敵方反擊傷害：` + e.damage + `　目前生命 ` + e.hp + `／` + e.max ];
}

function Gi() {
    return [ `先預覽成功率與成本。`, `確認後才扣道具。`, `放籠後會晃動，成功才入隊，失敗則對方反擊。`, `成功後才出現命名。隊伍已滿時，新夥伴會先去育幼所。` ];
}

function Ki(e, t, n, r = 1) {
    for (let i = n - r; i <= n + r; i++) for (let n = t - r; n <= t + r; n++) if ((e.rows[i]?.[n] ?? ``) === `r`) return !0;
    return !1;
}

function qi(e, t, n) {
    if (e.id !== `field-route` && e.id !== `cave-ore`) return ``;
    let r = e.rows[Math.round(n)]?.[Math.round(t)] ?? ``;
    return e.id === `cave-ore` ? r === `f` ? `遇敵區　推薦等級十以上　棲地：礦洞岩縫` : `安全區　此處不會遇敵` : !Ki(e, Math.round(t), Math.round(n), 1) && r !== `r` ? `` : `危險草區　推薦等級三到六　棲地：田埂高草`;
}

function Ji(e, t, n, r) {
    return e === `bay-town` && n >= r - 4 && t >= 14 && t <= 19;
}

function Yi(e, t, n, r) {
    return Ji(e, t, n, r) ? `前方出口：田埂路` : ``;
}

function Xi(e = `down`) {
    return {
        dir: e,
        pending: null,
        since: 0
    };
}

function Zi(e, t, n) {
    return Math.abs(e) < .18 && Math.abs(t) < .18 ? n : Math.abs(e) > Math.abs(t) ? e < 0 ? `left` : `right` : Math.abs(t) > 0 ? t < 0 ? `up` : `down` : n;
}

function Qi(e, t, n, r) {
    return !r || t === e.dir ? {
        dir: e.dir,
        pending: null,
        since: n
    } : e.pending === t ? n - e.since < 180 ? e : {
        dir: t,
        pending: null,
        since: n
    } : {
        dir: e.dir,
        pending: t,
        since: n
    };
}

var $i = `試玩體驗特例`, ea = `小型夥伴不載人`, ta = `目前沒有可載人的中大型夥伴，請改用小型夥伴尋寶／採集／偵查`;

function na(e) {
    return e.stage <= 1 ? `小型` : e.stage === 2 ? `中型` : `大型`;
}

function ra(e) {
    return e?.ride ? na(e) !== `小型` : !1;
}

function ia(e) {
    return e === `up` ? {
        x: 0,
        y: -.3,
        scale: .7
    } : e === `left` ? {
        x: -.06,
        y: -.24,
        scale: .72
    } : e === `right` ? {
        x: .06,
        y: -.24,
        scale: .72
    } : {
        x: 0,
        y: -.2,
        scale: .74
    };
}

function aa(e) {
    return e !== `right` && e !== `down`;
}

function oa(e, t, n, r = 0) {
    let i = t * .94, a = i - n * .42 + r, o = aa(e), s = ia(e);
    return {
        mountCy: a,
        seatX: (o ? 1 : -1) * n * .02 + s.x * t * .03,
        seatY: a + n * .01 + s.y * t * .01,
        ground: i
    };
}

function sa(e) {
    return e ? 130 : 190;
}

function ca(e) {
    let t = [];
    if (!e.canCarry && !e.small && t.push(`這位夥伴目前不能載人`), t.push(`所需信物：` + (e.tokens > 0 ? `已持有` : `尚未持有`)), 
    t.push(`訓練資格：` + (e.trained ? `已取得` : `尚未取得`)), !e.trained || e.tokens <= 0) {
        let n = [ e.tokens <= 0 ? `信物` : ``, e.trained ? `` : `訓練資格` ].filter(Boolean).join(`、`);
        t.push(`未滿足條件：` + n);
    }
    return e.playtest && e.canCarry && t.push($i), t;
}

var la = `試玩版體驗解鎖（正式版需對應信物與訓練資格）`;

function ua(e, t) {
    return t > 0 && e.includes(`ride_trained`);
}

function da(e, t, n, r = !0, i = 0) {
    if (!e || e.isEgg) return {
        ok: !1,
        reason: `沒有可騎的夥伴`
    };
    let a = Vr(t, e);
    if (!ra(a) || !a.ride) return {
        ok: !1,
        reason: a.stage <= 1 || !a.ride ? ea : `這位夥伴不能騎`
    };
    let o = t.ride.kinds[a.ride.kind];
    return o?.requiresFlag && !n.includes(o.requiresFlag) ? {
        ok: !1,
        reason: `還沒取得對應的出行許可`
    } : !r && !ua(n, i) ? {
        ok: !1,
        reason: `正式出行還需要對應信物與訓練資格`
    } : {
        ok: !0,
        ride: {
            kind: a.ride.kind,
            speed: a.ride.speed
        },
        playtest: r
    };
}

function fa(e, t, n, r) {
    let i = r[e];
    return i ? t === `underwater` ? !i.solid || !!i.needsRide : !i.solid && !i.needsRide ? !0 : n ? !!(n.kind === `fly` && (i.flyOk || i.needsRide === `fly`) || i.needsRide && n.kind === i.needsRide) : !1 : !1;
}

function pa(e, t) {
    return e ? 190 : t ? 170 : 285;
}

function ma(e = `down`) {
    return {
        facing: e,
        armedDir: null,
        armedAt: 0,
        stepping: !1
    };
}

function ha(e, t, n, r = 100, i = !1) {
    return t ? i ? t === e.facing ? e.stepping ? {
        gate: {
            facing: e.facing,
            armedDir: t,
            armedAt: e.armedAt,
            stepping: !0
        },
        action: `step`
    } : {
        gate: {
            facing: e.facing,
            armedDir: t,
            armedAt: n,
            stepping: !0
        },
        action: `step`
    } : {
        gate: {
            facing: t,
            armedDir: t,
            armedAt: n,
            stepping: !0
        },
        action: `step`
    } : t === e.facing ? e.armedDir === t ? !e.stepping && n - e.armedAt < r ? {
        gate: e,
        action: `none`
    } : {
        gate: {
            facing: e.facing,
            armedDir: t,
            armedAt: e.armedAt,
            stepping: !0
        },
        action: `step`
    } : {
        gate: {
            facing: e.facing,
            armedDir: t,
            armedAt: n,
            stepping: !1
        },
        action: `none`
    } : {
        gate: {
            facing: t,
            armedDir: t,
            armedAt: n,
            stepping: !1
        },
        action: `turn`
    } : {
        gate: {
            ...e,
            armedDir: null,
            armedAt: 0,
            stepping: !1
        },
        action: `none`
    };
}

var ga = {
    up: [ 0, -1 ],
    down: [ 0, 1 ],
    left: [ -1, 0 ],
    right: [ 1, 0 ]
};

function _a(e, t = !1) {
    let n = Math.min(Math.max(e, 0), 50);
    return t ? Math.min(n, 16) : n;
}

function va(e, t, n) {
    return e.rows[n]?.[t] ?? `#`;
}

function ya(e, t, n) {
    return e.npcs.some(e => e.x === t && e.y === n);
}

function ba(e, t, n, r, i) {
    return t < 0 || n < 0 || n >= e.rows.length || t >= (e.rows[0]?.length ?? 0) || ya(e, t, n) ? !1 : fa(va(e, t, n), e.kind, i, r);
}

function xa(e, t, n, r, i) {
    let [a, o] = ga[t], s = e.x + a, c = e.y + o, l = n => ({
        moved: !1,
        blocked: n,
        exit: null,
        encounter: !1,
        x: e.x,
        y: e.y,
        dir: t
    });
    if (s < 0 || c < 0 || c >= n.rows.length || s >= (n.rows[0]?.length ?? 0)) return l(`bounds`);
    if (ya(n, s, c)) return l(`npc`);
    let u = va(n, s, c);
    if (!fa(u, n.kind, i, r)) return l(`wall`);
    let d = n.exits.find(e => e.x === s && e.y === c) ?? null;
    return {
        moved: !0,
        blocked: null,
        exit: d ? {
            map: d.map,
            x: d.tx,
            y: d.ty
        } : null,
        encounter: !!r[u]?.encounter,
        x: s,
        y: c,
        dir: t
    };
}

function Sa(e, t, n, r, i, a) {
    if (t === r && n === i) return 0;
    let o = (e, t) => e + `,` + t, s = new Set([ o(t, n) ]), c = [ {
        x: t,
        y: n,
        d: 0
    } ];
    for (;c.length; ) {
        let t = c.shift();
        for (let [n, l] of [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ] ]) {
            let u = t.x + n, d = t.y + l, f = o(u, d);
            if (!s.has(f)) {
                if (u === r && d === i) return t.d + 1;
                ba(e, u, d, a) && (s.add(f), c.push({
                    x: u,
                    y: d,
                    d: t.d + 1
                }));
            }
        }
    }
    return Math.abs(r - t) + Math.abs(i - n);
}

function Ca(e, t, n = `到對話格`) {
    return t <= 0 ? e + (n === `到對話格` ? `　已抵達，可以交談` : `　已抵達`) : e + `　` + n + `　可走 ` + t + ` 步`;
}

function wa(e, t) {
    return e === t ? e : e === `bay-town` || e === `cave-ore` ? `field-route` : e === `field-route` && t === `cave-ore` ? `cave-ore` : e === `field-route` ? `bay-town` : t;
}

function Ta(e, t, n, r) {
    if (ba(e, t, n, r)) return {
        x: t,
        y: n
    };
    for (let [i, a] of [ [ 0, 1 ], [ 0, -1 ], [ 1, 0 ], [ -1, 0 ] ]) if (ba(e, t + i, n + a, r)) return {
        x: t + i,
        y: n + a
    };
    return {
        x: t,
        y: n
    };
}

function Ea(e, t, n, r, i) {
    let a = wa(e.id, r), o = e.exits.filter(e => e.map === a), s = 1 / 0;
    for (let r of o) {
        let a = Ta(e, r.x, r.y, i);
        s = Math.min(s, Sa(e, t, n, a.x, a.y, i));
    }
    return Number.isFinite(s) ? Math.max(1, s) : 1;
}

var Da = `bantu:tap-mode`;

function Oa(e) {
    return e === `step` ? `點按一步` : `短按只轉向`;
}

function ka(e) {
    return e === `step` ? `點一下方向就走一步，按住會持續前進。` : `短按只轉向，按住約十分之一秒後才開始移動。`;
}

function Aa(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        return e?.getItem(`bantu:tap-mode`) === `step` ? `step` : `turn`;
    } catch {
        return `turn`;
    }
}

function ja(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(Da, e);
    } catch {}
}

function Ma(e, t, n, r) {
    let i = n - e, a = r - t;
    return Math.abs(i) > Math.abs(a) ? i < 0 ? `left` : `right` : a < 0 ? `up` : `down`;
}

function Na(e, t, n, r, i, a) {
    let o = Math.abs(e - n) + Math.abs(t - r), s = Math.abs(Math.round(i) - n) + Math.abs(Math.round(a) - r), c = Math.abs(Math.round(i) - e) + Math.abs(Math.round(a) - t);
    return o >= 1 && s >= 1 && c >= 1;
}

function Pa(e, t, n, r, i) {
    let a = [ {
        x: e,
        y: t + 1
    }, {
        x: e - 1,
        y: t
    }, {
        x: e + 1,
        y: t
    }, {
        x: e,
        y: t - 1
    }, {
        x: n,
        y: r + 1
    }, {
        x: n - 1,
        y: r
    }, {
        x: n + 1,
        y: r
    }, {
        x: n,
        y: r - 1
    } ];
    for (let o of a) if ((o.x !== e || o.y !== t) && (o.x !== n || o.y !== r) && i.open(o.x, o.y)) return o;
    return {
        x: e,
        y: t + 1
    };
}

function Fa(e, t) {
    let n = e.typeOrder.indexOf(t);
    if (n < 0) throw Error(`unknown type ` + t);
    return n;
}

function Ia(e, t, n) {
    let r = Fa(n, e), i = 1;
    for (let e of t) {
        let t = Fa(n, e), a = n.chart[r]?.[t];
        i *= a ?? 1;
    }
    return i;
}

function La(e, t, n) {
    return t.includes(e) ? n.rules.sameTypeSkill : 1;
}

function Ra(e, t, n) {
    if (!(e.seen.includes(t) || e.caught.includes(t))) return [ `尚未登錄這隻萌伴的圖鑑，相性先不公開。` ];
    let r = n.speciesById.get(t);
    if (!r) return [ `尚未登錄這隻萌伴的圖鑑，相性先不公開。` ];
    let i = r.types.map(e => n.typeById.get(e)?.name ?? ``).filter(Boolean).join(`、`) || `未知屬性`, a = n.types.filter(e => Ia(e.id, r.types, n) > 1.05).map(e => e.name), o = n.types.filter(e => Ia(e.id, r.types, n) < .95).map(e => e.name);
    return [ `已登錄圖鑑，對方屬性：` + i + `。`, a.length ? `較有效的屬性：` + a.join(`、`) + `。` : `目前沒有特別剋制的屬性。`, o.length ? `效果較弱的屬性：` + o.slice(0, 4).join(`、`) + `。` : `沒有明顯不利的屬性。` ];
}

function za(e, t, n) {
    return n ? `屬性克制：我方的` + e + `對` + t + `較有效。效果絕佳時傷害會提高。` : `屬性不利：我方的` + e + `對` + t + `效果較弱。可換剋制屬性或改用有效招式。`;
}

function Ba(e) {
    return e.flags.includes(`visited:field-route`) || e.map === `field-route` || e.flags.includes(`left_town`) ? {
        map: `field-route`,
        x: 8,
        y: 4,
        name: `田埂路高草`,
        hint: `田埂路高草的野生萌伴等級大約三到六，適合先練等。`
    } : {
        map: `bay-town`,
        x: 16,
        y: 16,
        name: `晨露鎮東口`,
        hint: `先從晨露鎮往東到田埂路，再進高草練等。`
    };
}

function Va(e) {
    let t = Ba(e);
    return [ t.hint, `可走導航前往` + t.name + `。` ];
}

var Ha = `bantu:track-fold`, Ua = `bantu:v52:track-seen`;

function Wa(e, t, n) {
    let r = e.replace(/[。．.]$/, ``);
    return r.includes(`交付`) ? `交付　` + n : r.includes(`收服`) ? `收服　` + t : r.includes(`對戰`) || r.includes(`挑戰`) ? `挑戰　` + n : r.includes(`交談`) || r.includes(`找`) ? `尋找　` + n : (r.includes(`進入`) || r.includes(`走到`) || r.includes(`前往`), 
    `前往　` + t);
}

function Ga(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        return e?.getItem(Ha) === `1`;
    } catch {
        return !1;
    }
}

function Ka(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(Ha, e ? `1` : `0`);
    } catch {}
}

function qa(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        return e?.getItem(Ua) === `1`;
    } catch {
        return !1;
    }
}

function Ja(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        e?.setItem(Ua, `1`);
    } catch {}
}

function Ya(e, t) {
    return e ? t : !1;
}

var Xa = [ `玩家好友`, `村鎮人物`, `公會` ], Za = {
    opened: !1,
    members: [],
    notice: `公會通訊與成員名單將於正式連線版開放`
}, Qa = `對方目前離線，無法接通語音電話，可改寄簡訊留言`, $a = [ {
    id: `friend-qinghe`,
    kind: `玩家好友`,
    name: `青禾`,
    title: `示例好友`,
    presence: `上線中`,
    demo: !0
}, {
    id: `friend-xiaoman`,
    kind: `玩家好友`,
    name: `小滿`,
    title: `示例好友`,
    presence: `上線中`,
    demo: !0
}, {
    id: `friend-ashi`,
    kind: `玩家好友`,
    name: `阿石`,
    title: `示例好友`,
    presence: `已離線`,
    demo: !0
}, {
    id: `friend-wanqing`,
    kind: `玩家好友`,
    name: `晚晴`,
    title: `示例好友`,
    presence: `已離線`,
    demo: !0
} ], eo = [ {
    id: `nanny`,
    kind: `村鎮人物`,
    name: `晨露鎮育幼師`,
    title: `育幼師`,
    presence: `常駐可聯絡`,
    demo: !1
}, {
    id: `mishu`,
    kind: `村鎮人物`,
    name: `新手嚮導・米穗`,
    title: `新手嚮導`,
    presence: `常駐可聯絡`,
    demo: !1
}, {
    id: `smith`,
    kind: `村鎮人物`,
    name: `晨露鎮鑄匠`,
    title: `鑄匠`,
    presence: `常駐可聯絡`,
    demo: !1
}, {
    id: `shopkeep`,
    kind: `村鎮人物`,
    name: `晨露鎮雜貨商`,
    title: `雜貨商`,
    presence: `常駐可聯絡`,
    demo: !1
} ];

function to() {
    return [ ...$a, ...eo ];
}

function no(e) {
    return e === `玩家好友` ? $a : e === `村鎮人物` ? eo : [];
}

function ro(e) {
    return to().find(t => t.id === e);
}

function io(e) {
    return e.presence !== `已離線`;
}

function ao(e) {
    return e.kind === `玩家好友` ? e.presence : `常駐可聯絡`;
}

function oo(e, t) {
    return e === `nanny` ? `我是晨露鎮育幼師。你目前在${t.areaName}，最近育幼院是${t.nurseryName}，預估代運費 ${t.fee.total} 金幣。${lr}。隊伍滿了又成功捕獲時，可以用手機聯絡我付費代運。` : e === `mishu` ? `我是新手嚮導米穗。剛上路可以先看手帖說明，底部有隊伍、背包、圖鑑、設定與手帖。還沒拿到坐騎前，可以按住跑步鍵趕路。` : e === `smith` ? `我是晨露鎮鑄匠。十種信物只能靠擊敗十城最強宮主取得，無法自行打造。我這裡能把礦石煉成進階收服籠和冒險護具。` : e === `shopkeep` ? `我是晨露鎮雜貨商。店裡有補血飲料、乾糧和收服用的小道具。海貝夠的話，直接來店裡挑選就好。` : `我收到你的留言了。`;
}

function so(e) {
    return e.presence === `已離線` ? `` : e.id === `friend-qinghe` ? `我在線上。有事直接說，等等一起去田埂路看看。` : `收到了，我現在方便通話，也可以繼續留言。`;
}

function co(e, t) {
    let n = [ `我是晨露鎮育幼師。你目前在${e.areaName}，最近育幼院是${e.nurseryName}。`, `距離等級${e.distanceTier}，區域危險程度${e.dangerTier}，預估代運費 ${e.fee.total} 金幣。`, lr + `。`, `隊伍已滿又成功捕獲時，可依滿隊收運說明選一隻付費送往育幼院。` ];
    return t && n.push(`你現在隊伍已滿。若剛捕獲成功，請依滿隊收運說明辦理。`), n;
}

function lo(e, t, n) {
    return e.id === `nanny` ? co(t, n) : e.kind === `村鎮人物` ? [ oo(e.id, t) ] : [ `${e.name}已接通。這是示例好友的語音通話，可以稍後再聊。` ];
}

function uo(e, t) {
    return [ ...e, t ];
}

function fo(e, t, n, r, i) {
    let a = n.trim(), o = {
        id: `m` + r + `-` + t.id,
        contactId: t.id,
        from: `我`,
        text: a,
        at: r,
        offlineNote: t.kind === `玩家好友` && t.presence === `已離線`
    }, s = uo(e, o), c = null, l = t.kind === `村鎮人物` ? oo(t.id, i) : so(t);
    return l && (c = {
        id: `r` + r + `-` + t.id,
        contactId: t.id,
        from: `對方`,
        text: l,
        at: r + 1,
        offlineNote: !1
    }, s = uo(s, c)), {
        lines: s,
        sent: o,
        reply: c
    };
}

function po(e, t) {
    return e.filter(e => e.contactId === t);
}

function mo(e) {
    let t = Math.max(0, Math.floor(e / 1e3));
    return `通話 ${Math.floor(t / 60)} 分 ${t % 60} 秒`;
}

function ho(e) {
    return e > .55 ? `對手生命還太高，先削弱再放籠更容易成功！` : `差一點就罩住了！可以試試再削弱或換高級捕獲籠。`;
}

function go(e, t) {
    let n = e - t, r = Math.abs(n);
    return r <= 80 ? `perfect` : r <= 160 ? `good` : n < 0 ? `early` : `late`;
}

function _o(e) {
    return e === `perfect` ? `完美` : e === `good` ? `良好` : e === `early` ? `過早` : `過晚`;
}

function vo(e) {
    let t = e.find(e => e.judge === `early` || e.judge === `late`);
    return t ? t.judge === `early` ? `第 ` + t.beat + ` 拍稍微按早了，對準金色圓環按下就能提升成功率` : `第 ` + t.beat + ` 拍慢了一拍，對準金色圓環按下就能提升成功率` : `溝通還沒打動牠，可以再削弱或換個牠喜歡的方式試試。`;
}

function z(e) {
    let t = e + 1831565813 >>> 0;
    return t = Math.imul(t ^ t >>> 15, t | 1), t ^= t + Math.imul(t ^ t >>> 7, t | 61), 
    [ ((t ^ t >>> 14) >>> 0) / 4294967296, t >>> 0 ];
}

function yo(e, t) {
    let [n, r] = z(e);
    return [ Math.floor(n * t), r ];
}

function bo(e, t) {
    let [n, r] = z(e), i = n * t.reduce((e, t) => e + t, 0);
    for (let e = 0; e < t.length; e++) if (i -= t[e], i <= 0) return [ e, r ];
    return [ t.length - 1, r ];
}

function xo(e, t) {
    let n = e, r;
    [r, n] = bo(n, t.rules.traitCountWeights);
    let i = [];
    for (let e = 0; e < r; e++) {
        let e = t.rarities.map(e => e.weight), r;
        [r, n] = bo(n, e);
        let a = t.rarities[r];
        if (!a) break;
        let o = t.traits.filter(e => e.rarity === a.id && !i.includes(e.id));
        if (!o.length) continue;
        let s;
        [s, n] = bo(n, o.map(() => 1)), i.push(o[s].id);
    }
    return {
        ids: i,
        seed: n
    };
}

function So(e, t) {
    let [n, r] = bo(e, t.personalities.map(e => e.weight ?? 1));
    return {
        id: t.personalities[n].id,
        seed: r
    };
}

var Co = 1;

function wo() {
    return Co += 1, `m` + Co.toString(36) + Math.floor(Math.random() * 1e6).toString(36);
}

function To(e, t, n, r, i) {
    let a = r >>> 0, o = {};
    for (let e of Ar) {
        let t;
        [t, a] = yo(a, 5), o[e] = t;
    }
    let s = i?.personalityId;
    if (!s) {
        let e = So(a, n);
        s = e.id, a = e.seed;
    }
    let c = i?.traitIds;
    if (!c) {
        let e = xo(a, n);
        c = e.ids, a = e.seed;
    }
    let l = Math.max(1, Math.min(n.rules.maxLevel, t)), u = i?.uid ?? wo(), d = {
        uid: u,
        instanceId: u,
        speciesId: e,
        level: l,
        exp: 0,
        iv: o,
        personalityId: s,
        traitIds: c.slice(0, 3),
        affection: 0,
        moves: Mr(jr(e, l, n)),
        learnedSkillIds: jr(e, l, n),
        equippedSkillIds: Mr(jr(e, l, n)),
        hp: 1,
        isEgg: i?.asEgg,
        hatchAtStep: i?.hatchAtStep,
        breedCount: 0,
        breedReadyStep: 0
    };
    return d.hp = Ur(d, n), {
        mon: d,
        seed: a
    };
}

function Eo(e, t) {
    return t.rules.expA + e * t.rules.expB + e * e * t.rules.expC;
}

function Do(e, t, n) {
    let r = {
        levels: [],
        moves: [],
        offers: []
    };
    if (e.isEgg) return r;
    Nr(e, n);
    let i = e.level;
    for (e.exp += t; e.level < n.rules.maxLevel && e.exp >= Eo(e.level, n); ) e.exp -= Eo(e.level, n), 
    e.level += 1, r.levels.push(e.level);
    if (r.levels.length) {
        let t = Fr(e, n, i);
        r.moves.push(...t.auto), r.offers.push(...t.offers);
    }
    let a = n.speciesById.get(e.speciesId);
    return a?.evolvesTo && a.evolveLevel && !a.evolveItem && e.level >= a.evolveLevel && (r.evolveTo = a.evolvesTo), 
    e.hp = Math.max(0, Math.min(e.hp, Ur(e, n))), r;
}

function Oo(e, t) {
    let n = t.speciesById.get(e.speciesId);
    if (!n?.evolvesTo || !t.speciesById.has(n.evolvesTo)) return !1;
    let r = e.hp / Math.max(1, Ur(e, t));
    e.speciesId = n.evolvesTo, Nr(e, t);
    for (let n of jr(e.speciesId, e.level, t)) e.learnedSkillIds.includes(n) || e.learnedSkillIds.push(n), 
    !e.equippedSkillIds.includes(n) && e.equippedSkillIds.length < 4 && e.equippedSkillIds.push(n);
    return e.moves = e.equippedSkillIds.slice(0, 4), e.hp = Math.max(1, Math.round(Ur(e, t) * r)), 
    !0;
}

function ko(e, t, n, r) {
    let i = n.speciesById.get(e.speciesId)?.baseExp ?? 40, a = n.rules.expAdd + Math.floor(e.level * n.rules.expDiv) + Math.floor(Math.max(0, i - 40) / 2), o = Math.max(55, Math.min(80, a)), s = e.level - r, c = 1;
    s > 0 ? c = Math.min(2.5, 1 + s * .22) : s < 0 && (c = Math.max(.15, .78 ** -s));
    let l = Math.max(1, Math.round(o * c));
    return t ? Math.floor(l * n.rules.trainerExpMult) : l;
}

var Ao = `單階型態（無進化分支）`;

function jo(e) {
    return !!e?.evolvesTo;
}

function Mo(e, t) {
    return !e || !jo(e) && !t.species.some(t => t.evolvesTo === e.id) ? Ao : jo(e) ? t.tierById.get(e.tier)?.name ?? e.tier : `已達最終型態`;
}

function No(e, t) {
    return e ? !e.evolvesTo || !e.evolveLevel ? e.stage <= 1 ? Ao : `已達最終型態` : `距離下次進化：還差 ` + Math.max(0, e.evolveLevel - t) + ` 級（目標 ` + e.evolveLevel + ` 級）` : Ao;
}

function Po(e, t) {
    return e.isEgg ? `還在蛋裡` : No(t.speciesById.get(e.speciesId), e.level);
}

function Fo(e, t) {
    return e.isEgg ? `還在蛋裡` : Mo(t.speciesById.get(e.speciesId), t);
}

function Io(e, t) {
    let n = e.party.findIndex(e => e.uid === t && !e.isEgg);
    if (n < 0) return !1;
    if (n > 0) {
        let [t] = e.party.splice(n, 1);
        t && e.party.unshift(t);
    }
    return e.follower = 0, e.riding = !1, !0;
}

function Lo(e) {
    return e.findIndex(e => !e.isEgg && e.hp > 0);
}

function Ro(e, t) {
    if (!e.length) return -1;
    let n = (t % e.length + e.length) % e.length;
    for (let t = 1; t <= e.length; t++) {
        let r = (n + t) % e.length, i = e[r];
        if (i && !i.isEgg && i.hp > 0) return r;
    }
    return -1;
}

function zo(e, t) {
    let n = e[t];
    if (n && !n.isEgg && n.hp > 0) return t;
    let r = Ro(e, t);
    return r >= 0 ? r : n && !n.isEgg ? t : e.findIndex(e => !e.isEgg);
}

function Bo(e, t = !1) {
    return e.isEgg || e.hp > 0 ? `健康` : t ? `疲憊` : `倒下`;
}

function Vo(e, t) {
    let n = e.map((e, t) => ({
        mon: e,
        index: t
    })).filter(e => !e.mon.isEgg), r = e[t];
    if (r && !r.isEgg && r.hp > 0) {
        let e = n.findIndex(e => e.mon.uid === r.uid);
        if (e >= 0) return e;
    }
    let i = n.findIndex(e => e.mon.hp > 0);
    return Math.max(0, i);
}

function Ho(e, t, n, r) {
    if (r <= 0) return t;
    let i = Math.max(0, Math.min(1, n / r));
    return e + (t - e) * i;
}

function Uo(e, t, n, r) {
    let i = n % 2 == 0 ? 1 : 2;
    return !e || t < .15 || t >= .8 ? 0 : i;
}

function Wo(e, t, n, r) {
    let i = Uo(e, t, n, r);
    if (!e) return {
        col: i,
        next: i,
        mix: 0
    };
    let a = n % 2 == 0 ? 1 : 2;
    return t >= .1 && t < .15 ? {
        col: 0,
        next: a,
        mix: (t - .1) / .05
    } : t >= .75 && t < .8 ? {
        col: a,
        next: 0,
        mix: (t - .75) / .05
    } : {
        col: i,
        next: i,
        mix: 0
    };
}

function Go(e, t) {
    if (!e || t < .15 || t >= .8) return 1;
    let n = (t - .15) / .65;
    return .9 + Math.sin(n * Math.PI) * .12;
}

function Ko(e) {
    return +(e % 2 == 0);
}

function qo(e, t, n, r = !1) {
    return e ? t < (r ? .16 : .18) ? 0 : t < (r ? .52 : .56) ? n % 2 == 0 ? 1 : 3 : t < (r ? .74 : .78) ? 2 : 0 : 0;
}

function Jo(e, t = !1) {
    return e !== 1 && e !== 3 ? 0 : t ? 2 : 1.5;
}

function Yo(e, t, n) {
    let r = e + Math.max(0, n);
    return r < t ? {
        age: r,
        arrived: !1,
        overflow: 0
    } : {
        age: t,
        arrived: !0,
        overflow: r - t
    };
}

var Xo = {
    hp: `生命`,
    patk: `物攻`,
    pdef: `物防`,
    satk: `特攻`,
    sdef: `特防`,
    spe: `速度`
};

function Zo(e, t) {
    return e ? e.seen.includes(t) || e.caught.includes(t) : !1;
}

function Qo(e, t) {
    let n = e.id.toString().padStart(3, `0`);
    return t ? `${n} ${e.name}` : `${n} ？？？`;
}

var $o = `尚未遇見這隻萌伴，繼續冒險探索就能揭開它的真面目。`;

function es(e, t, n, r, i, a = i) {
    if (r === `caught` && !i.has(e.id) || r === `seen` && (!a.has(e.id) || i.has(e.id)) || r === `unseen` && a.has(e.id) || r === `open` && !e.implemented || r === `locked` && e.implemented || n && (!a.has(e.id) || !e.types.includes(n))) return !1;
    let o = t.trim();
    return !o || e.id.toString().padStart(3, `0`).includes(o) || String(e.id) === o ? !0 : a.has(e.id) && e.name.includes(o);
}

function ts(e) {
    return Ar.reduce((t, n) => t + (e.base[n] ?? 0), 0);
}

function ns(e) {
    return Ar.map(t => ({
        id: t,
        label: Xo[t],
        value: e.base[t] ?? 0
    }));
}

function rs(e, t) {
    let n = [], r = t.speciesById.get(e.babyId) ?? e, i = new Set;
    for (;r && !i.has(r.id); ) i.add(r.id), n.push(r), r = r.evolvesTo ? t.speciesById.get(r.evolvesTo) : void 0;
    return n;
}

function is(e, t) {
    if (!e.implemented) return `後續開放區域`;
    if (e.obtain) return e.obtain;
    let n = t.species.find(t => t.evolvesTo === e.id);
    return n?.evolveLevel ? `${n.name}升到 ${n.evolveLevel} 級後進化` : e.habitat && e.habitat !== `未開放` ? `可在${e.habitat}遇見` : `旅途中遇見後可收服`;
}

function as(e) {
    if (!e.implemented) return `後續開放區域`;
    if (!e.catchPref) return `尚未記錄喜好`;
    let t = e.catchPref.prefer === `food` ? `食物` : `音樂`;
    return `食物 ${e.catchPref.food}　音樂 ${e.catchPref.music}　偏好${t}。${e.catchPref.clue}`;
}

function os(e, t) {
    if (!e) return null;
    let n = [ ...e.party, ...e.box, ...e.pendingOverflow ? [ e.pendingOverflow ] : [] ].filter(e => !e.isEgg && e.speciesId === t);
    return n.length ? n.reduce((e, t) => t.level > e.level ? t : e) : null;
}

function ss(e, t) {
    let n = new Set(e?.caught ?? []), r = new Set([ ...e?.seen ?? [], ...e?.caught ?? [] ]), i = 0, a = 0, o = 0;
    for (let e of t.species) n.has(e.id) ? o += 1 : r.has(e.id) ? a += 1 : i += 1;
    return {
        unseen: i,
        seen: a,
        owned: o,
        total: t.species.length
    };
}

function cs(e, t) {
    let n = t.species.filter(e => e.implemented).length, r = e?.caught.filter(e => t.speciesById.get(e)?.implemented).length ?? 0, i = ss(e, t);
    return `未發現 ${i.unseen}　已見過 ${i.seen}　已收服 ${i.owned}　開放進度 ${r} / ${n}　總圖鑑 ${t.species.length} 隻`;
}

function ls(e) {
    return e.implemented ? e.habitat.includes(`礦`) || e.habitat.includes(`洞`) ? `洞內光線穩定，白天與傍晚都可能遇見` : e.habitat.includes(`鎮`) ? `白天較常在鎮上遇見` : `白天與黃昏較常出現` : `後續開放區域`;
}

function us(e) {
    return e.implemented ? e.types.some(e => e.includes(`water`) || e === `t03`) ? `偏好潮濕或雨後` : e.habitat.includes(`礦`) || e.habitat.includes(`洞`) ? `偏好陰涼、少風的天氣` : `晴朗與微風時較活躍` : `後續開放區域`;
}

function ds(e, t) {
    if (!e.evolvesTo) {
        let n = t.species.find(t => t.evolvesTo === e.id);
        return n ? `已是進化後型態。前一階在${n.evolveLevel ?? 20}級進化而來。` : `無進化`;
    }
    let n = e.evolveLevel ?? (e.stage >= 2 ? 38 : 20);
    return e.stage >= 2 ? `二階進化條件：${Math.max(38, Math.min(42, n))}級` : `一階進化條件：${n}級`;
}

var fs = `clip.cage.roselle.bento.dew.tide_bead.frost_stone.checklist.chili.lantern_candy.trait_cloth.persona_note.nest_fiber.kin_fruit.saddle.float_board.wind_ring.burst_charm.giant_candy.awaken_shell.binder.copper_cage.crystal_cage.sturdy_charm.calm_sachet.ore_01.ore_02.ore_03.ore_04.ore_05.ore_06.ore_07.ore_08.ore_09.ore_10.ingot_01.ingot_02.ingot_03.ingot_04.ingot_05.ingot_06.ingot_07.ingot_08.ingot_09.ingot_10.token_01.token_02.token_03.token_04.token_05.token_06.token_07.token_08.token_09.token_10`.split(`.`);

function ps(e) {
    return `<img class="itemart" src="./assets/items/${fs.includes(e) ? e : `clip`}.png" alt="">`;
}

function ms(e) {
    return e.tags?.includes(`ore`) || e.id.startsWith(`ore_`) || e.id.startsWith(`ingot_`) ? `鑄造材料` : e.id.startsWith(`token_`) ? `通關信物` : e.id === `binder` ? `鑄造材料` : e.category === `healing` || e.category === `status` ? `恢復道具` : e.category === `capture` ? `收服道具` : e.category === `transform` ? `戰鬥道具` : e.category === `held` || e.category === `mount` ? `隨身道具` : e.category === `evolution` || e.category === `personality` || e.category === `trait` ? `培養道具` : e.category === `breeding` ? `育幼材料` : `旅途用品`;
}

function hs(e) {
    return e.category === `capture` || e.category === `transform` ? `戰鬥中使用` : e.id.startsWith(`token_`) ? `挑戰最終試煉時出示` : e.id.startsWith(`ore_`) || e.id.startsWith(`ingot_`) || e.id === `binder` ? `交給鑄匠鍛造時使用` : e.category === `breeding` ? `交給育幼師時使用` : e.category === `mount` || e.category === `held` ? `地圖上裝備或持有` : `地圖上對隊伍使用`;
}

function gs(e, t) {
    return e.price > 0 ? `雜貨店可買，參考價 ${e.price} ${t}` : e.id.startsWith(`ore_`) ? `委託與野外取得，不在商店販售` : e.id.startsWith(`token_`) ? `擊敗各地最強殿主取得` : e.id.startsWith(`ingot_`) || e.id === `cage` || e.id === `copper_cage` || e.id === `crystal_cage` || e.id === `sturdy_charm` || e.id === `calm_sachet` ? `鑄匠鍛造取得` : `旅途中取得，不在商店販售`;
}

function _s(e) {
    return !(e.category === `capture` || e.category === `transform` || e.category === `key` || e.id === `binder` || e.id.startsWith(`ore_`) || e.id.startsWith(`ingot_`) || e.id.startsWith(`token_`) || e.category === `breeding`);
}

function vs(e) {
    return !!e && (e.category === `key` || !!e.tags?.some(e => e === `ore` || e === `ingot` || e === `token`) || e.id === `binder` || e.id.startsWith(`ore_`) || e.id.startsWith(`ingot_`) || e.id.startsWith(`token_`));
}

var ys = [ `全部`, `收服`, `補給`, `材料`, `關鍵` ], bs = `bantu:v52:bag-pins`;

function xs(e) {
    return e ? e.category === `capture` || e.category === `transform` ? `收服` : e.category === `healing` || e.category === `status` || e.effect.healHp || e.effect.healPercent || e.effect.cureStatus ? `補給` : e.id.startsWith(`token_`) ? `關鍵` : vs(e) ? `材料` : e.category === `key` ? `關鍵` : `補給` : `關鍵`;
}

function Ss(e, t, n, r, i, a) {
    let o = r.trim(), s = e.filter(([e]) => {
        let r = t.get(e);
        return n !== `全部` && xs(r) !== n ? !1 : !o || (r?.name ?? ``).includes(o);
    });
    return s.sort((e, n) => Number(a.includes(n[0])) - Number(a.includes(e[0])) || i === `數量` && n[1] - e[1] || (t.get(e[0])?.name ?? ``).localeCompare(t.get(n[0])?.name ?? ``, `zh-Hant`)), 
    s;
}

function Cs(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        let t = e?.getItem(bs), n = t ? JSON.parse(t) : [];
        return Array.isArray(n) ? n.filter(e => typeof e == `string`) : [];
    } catch {
        return [];
    }
}

function ws(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(bs, JSON.stringify(e));
    } catch {}
}

function Ts(e, t, n, r = 1) {
    let i = n.itemById.get(t);
    if (!i) return {
        ok: !1,
        text: `沒有這個道具`,
        consumed: !1,
        seed: r
    };
    if (e.isEgg) return {
        ok: !1,
        text: `還在蛋裡`,
        consumed: !1,
        seed: r
    };
    let a = i.effect, o = Ur(e, n), s = !1, c = i.name + `沒有起作用`;
    if (a.fullHeal) e.hp = o, s = !0, c = B(e, n) + `的體力完全恢復了`; else if (a.healHp) {
        let t = e.hp;
        e.hp = Math.min(o, e.hp + a.healHp), s = e.hp > t, c = s ? B(e, n) + `恢復了體力` : `體力已經滿了`;
    } else if (a.healPercent) {
        let t = e.hp;
        e.hp = Math.min(o, e.hp + Math.max(1, Math.floor(o * a.healPercent))), s = e.hp > t, 
        c = s ? B(e, n) + `喝下去，舒服多了` : `體力已經滿了`;
    }
    if (a.cureStatus && (s = !0, c = B(e, n) + `的不適消下去了`), a.affection) {
        e.affection += a.affection;
        let r = n.personalityById.get(e.personalityId)?.favoriteItem === t;
        r && (e.affection += a.affection), s = !0, c = r ? B(e, n) + `特別喜歡這個` : B(e, n) + `的親密度上升了`;
    }
    if (a.evolve) return n.speciesById.get(e.speciesId)?.evolveItem === t && Oo(e, n) ? (s = !0, 
    c = `進化成了` + n.speciesById.get(e.speciesId)?.name, {
        ok: !0,
        text: c,
        consumed: !0,
        evolved: !0,
        seed: r
    }) : {
        ok: !1,
        text: `現在用不了`,
        consumed: !1,
        seed: r
    };
    if (a.rerollPersonality) {
        let t = So(r, n);
        return e.personalityId = t.id, s = !0, c = `個性變成了` + n.personalityById.get(e.personalityId)?.name, 
        {
            ok: !0,
            text: c,
            consumed: !0,
            seed: t.seed
        };
    }
    if (a.rerollTrait) {
        let t = xo(r, n);
        return e.traitIds = t.ids, s = !0, c = t.ids.length ? `詞條重新浮現` : `詞條暫時沉下去了`, {
            ok: !0,
            text: c,
            consumed: !0,
            seed: t.seed
        };
    }
    return a.setFlag ? (s = !0, c = `得到了` + i.name, {
        ok: !0,
        text: c,
        consumed: !0,
        flag: a.setFlag,
        seed: r
    }) : !s && !a.catchPower && !a.transformId && !a.heldDive && !a.statMod ? {
        ok: !1,
        text: c,
        consumed: !1,
        seed: r
    } : (a.catchPower || a.transformId || a.heldDive || a.statMod) && !s ? {
        ok: !1,
        text: `這件道具要在別的時機使用`,
        consumed: !1,
        seed: r
    } : {
        ok: s,
        text: c,
        consumed: s,
        seed: r
    };
}

function B(e, t) {
    return e.nickname?.trim() || (t.speciesById.get(e.speciesId)?.name ?? `夥伴`);
}

function Es(e, t, n, r, i = 1) {
    let a = r.shopById.get(t), o = a?.items.find(e => e.id === n), s = r.itemById.get(n), c = Math.floor(i);
    if (!a || !o || !s) return {
        ok: !1,
        text: `這裡不賣這個`
    };
    if (!(c >= 1)) return {
        ok: !1,
        text: `購買數量不對`
    };
    let l = o.price * c;
    return e.shells < l ? {
        ok: !1,
        text: `海貝不夠`
    } : (e.shells -= l, e.items[n] = (e.items[n] ?? 0) + c, {
        ok: !0,
        text: c === 1 ? `買下了` + s.name : `買下了` + s.name + ` ×` + c
    });
}

function Ds(e, t, n) {
    e.items[t] = Math.max(0, (e.items[t] ?? 0) + n), e.items[t] === 0 && delete e.items[t];
}

var Os = {
    g1: `token_01`,
    g2: `token_02`,
    g3: `token_03`,
    g4: `token_04`,
    g5: `token_05`,
    g6: `token_06`,
    g7: `token_07`,
    g8: `token_08`,
    g9: `token_09`,
    g10: `token_10`
};

function ks(e, t, n) {
    let r = Os[t];
    return !r || (e.items[r] ?? 0) > 0 ? null : (Ds(e, r, 1), n.itemById.get(r)?.name ?? r);
}

function As(e, t) {
    let n = [];
    for (let r of e.beaten) {
        let i = ks(e, r, t);
        i && n.push(i);
    }
    return n;
}

var js = `十種信物只能靠擊敗十城最強宮主取得，無法自行打造`;

function Ms(e, t) {
    let n = t.world.progression.tokenTag;
    return e.startsWith(`token_`) || !!t.itemById.get(e)?.tags?.includes(n);
}

function Ns(e) {
    return e.recipes.filter(t => (!t.station || t.station === `forge`) && !Ms(t.output.item, e));
}

function Ps(e, t, n) {
    let r = n.recipes.find(e => e.id === t);
    if (!r) return {
        ok: !1,
        text: `沒有這個配方`
    };
    if (Ms(r.output.item, n) || r.name.includes(`信物`)) return {
        ok: !1,
        text: js
    };
    for (let t of r.input) if ((e.items[t.item] ?? 0) < t.count) return {
        ok: !1,
        text: `材料不夠`
    };
    let i = 0;
    for (let t of e.skills) i += n.skillById.get(t)?.craftBonus ?? 0;
    for (let t of r.input) Ds(e, t.item, -t.count);
    return Ds(e, r.output.item, r.output.count + i), {
        ok: !0,
        text: `做成了` + (n.itemById.get(r.output.item)?.name ?? r.name)
    };
}

function Fs(e, t) {
    let n = t.world.progression.tokenTag, r = 0;
    for (let [i, a] of Object.entries(e.items)) a > 0 && t.itemById.get(i)?.tags?.includes(n) && (r += 1);
    return r;
}

function Is(e, t) {
    return t > 0 ? e > 0 ? Math.max(0, Math.floor(e / t)) : 0 : 99;
}

function Ls(e, t) {
    if (t <= 0) return 0;
    let n = Math.floor(e);
    return Number.isFinite(n) ? Math.max(1, Math.min(t, n)) : 1;
}

function Rs(e, t) {
    return Math.max(0, e) * Math.max(0, t);
}

function zs(e, t, n) {
    return e.input.map(e => {
        let r = t.items[e.item] ?? 0;
        return {
            id: e.item,
            name: n.itemById.get(e.item)?.name ?? e.item,
            have: r,
            need: e.count,
            ok: r >= e.count
        };
    });
}

function Bs(e) {
    return `${e.name}　${e.have} / ${e.need}`;
}

function Vs(e) {
    let t = e.filter(e => !e.ok).map(e => `${e.name} ${e.need - e.have}`);
    return t.length ? `缺少：` + t.join(`、`) : `材料足夠，可以鑄造`;
}

function Hs(e, t) {
    return e.desc ? e.desc : t.itemById.get(e.output.item)?.desc ?? `鑄造後可放進背包使用。`;
}

var Us = new Set([ `smelt_01`, `craft_clip`, `craft_copper_cage`, `craft_calm_sachet` ]);

function Ws(e, t) {
    return Us.has(e.id) ? !0 : e.input.some(e => (t.items[e.item] ?? 0) > 0 || t.flags.includes(`seen-item:` + e.item));
}

function Gs(e, t, n) {
    return Ms(e.output.item, n) || e.name.includes(`信物`) || !Ws(e, t) ? `未解鎖` : zs(e, t, n).every(e => e.ok) ? `可製作` : `材料不足`;
}

function Ks(e, t) {
    let n = {
        "可製作": [],
        "材料不足": [],
        "未解鎖": []
    };
    for (let r of Ns(t)) n[Gs(r, e, t)].push(r);
    return n;
}

function qs(e, t) {
    let n = t.itemById.get(e), r = n?.name ?? `材料`;
    return e === `ore_01` ? {
        name: r,
        source: `田埂路採集，也可由田務的巡田委託取得`,
        place: `田埂路`
    } : e === `ore_09` ? {
        name: r,
        source: `礦洞深處掉落，也可由礦洞試煉後取得`,
        place: `礦洞`
    } : e.startsWith(`ore_`) ? {
        name: r,
        source: `後續開放地區的野外與委託取得`,
        place: `後續地區`
    } : e === `binder` ? {
        name: r,
        source: `晨露鎮雜貨店購買`,
        place: `晨露鎮`
    } : e.startsWith(`ingot_`) ? {
        name: r,
        source: `把對應原礦交給鑄匠鍛造`,
        place: `晨露鎮`
    } : (n?.price ?? 0) > 0 ? {
        name: r,
        source: `雜貨店購買`,
        place: `晨露鎮`
    } : {
        name: r,
        source: `旅途中取得`,
        place: `目前開放地區`
    };
}

var Js = {
    hp: `生命`,
    patk: `物攻`,
    pdef: `物防`,
    satk: `特攻`,
    sdef: `特防`,
    spe: `速度`
};

function Ys(e) {
    let t = Math.round((e - 1) * 100);
    return t > 0 ? `提高百分之${t}` : t < 0 ? `降低百分之${Math.abs(t)}` : `沒有增減`;
}

function Xs(e) {
    if (!e) return `特性資料尚未寫入。`;
    if (e.name === `海肺`) return `海肺・探索・同行時可協助潛水`;
    let t = [];
    for (let [n, r] of Object.entries(e.statMod ?? {})) t.push(`${Js[n] ?? `能力`}${Ys(r)}`);
    e.affectionRate && e.affectionRate !== 1 && t.push(`親密度成長${Ys(e.affectionRate)}`), 
    e.blocksDive && t.push(`無法潛水`), (e.grantDive || (e.dive ?? 0) > 0) && t.push(`可以協助潛水`);
    let n = t.length ? t.join(`，`) : e.flavor || `沒有額外增幅`;
    return `${e.name}：實際增幅為${n}。觸發條件：同行並持有此特性時生效。持續時間：只要還在隊伍中就一直有效。`;
}

function Zs(e, t) {
    let n = t.skillById.get(e);
    if (!n) return `技能資料尚未寫入。`;
    let r = [];
    for (let [e, t] of Object.entries(n.statMod ?? {})) r.push(`${Js[e] ?? `能力`}${Ys(t)}`);
    n.craftBonus && r.push(`製作時多得到${n.craftBonus}份`);
    let i = r.length ? r.join(`，`) : n.desc;
    return `${n.name}：實際增幅為${i}。觸發條件：學會並持有此技能時生效。持續時間：學會後一直有效。`;
}

function Qs(e, t, n) {
    let r = e.traitIds.map(e => Xs(t.traitById.get(e))), i = n.map(e => Zs(e, t));
    return [ ...r, ...i ];
}

function $s(e) {
    return `成長資質：` + [ [ `生命`, e.iv.hp ?? 0 ], [ `物攻`, e.iv.patk ?? 0 ], [ `物防`, e.iv.pdef ?? 0 ], [ `特攻`, e.iv.satk ?? 0 ], [ `特防`, e.iv.sdef ?? 0 ], [ `速度`, e.iv.spe ?? 0 ] ].map(([e, t]) => `${e}${t}`).join(`、`) + `。資質越高，同級時能力越好。`;
}

function ec(e) {
    return e >= 80 ? `親密度 ${e}。已經很親近，同行時更容易跟上。` : e >= 40 ? `親密度 ${e}。相處穩定，繼續同行與照顧會再提高。` : `親密度 ${e}。還在熟悉彼此，多同行、餵食與並肩作戰會提高。`;
}

var tc = `bantu:text-speed`, nc = `bantu:quality`, rc = `bantu:shake`, ic = `第二十五版`, ac = [ `直式戰鬥改成速度列、舞台、訊息與行動鈕由上而下分開，雙方萌伴都看得到。`, `晨露鎮與田埂路清掉殘影、雙路牌與底邊色塊，礦洞道岔只留一處標示。`, `夥伴可摸頭、確認後餵食、偵查棲地，並記下同行與地區發現。` ];

function oc(e) {
    return e === `慢` ? 900 : e === `快` ? 0 : 420;
}

function sc(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        let t = e?.getItem(tc);
        if (t === `慢` || t === `中` || t === `快`) return t;
    } catch {}
    return `中`;
}

function cc(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(tc, e);
    } catch {}
}

function lc(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        let t = e?.getItem(nc);
        if (t === `標準` || t === `高`) return t;
    } catch {}
    return `高`;
}

function uc(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(nc, e);
    } catch {}
}

function dc(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        let t = e?.getItem(rc);
        if (t === `關`) return !1;
        if (t === `開`) return !0;
    } catch {}
    return !0;
}

function fc(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(rc, e ? `開` : `關`);
    } catch {}
}

function pc(e) {
    let t = Math.max(0, Math.floor(e / 1e3));
    return `${Math.floor(t / 3600)}小時${Math.floor(t % 3600 / 60)}分`;
}

function mc(e) {
    let t = new Date(e), n = e => String(e).padStart(2, `0`);
    return `${t.getFullYear()}年${t.getMonth() + 1}月${t.getDate()}日 ${n(t.getHours())}時${n(t.getMinutes())}分`;
}

function hc(e) {
    return [ ic, `所在地點：${e.place}`, `隊伍摘要：${e.party}`, `累計遊玩時數：${e.play}` ].join(`\n`);
}

function gc(e, t) {
    let n = e?.scrollTop ?? 0;
    return t(), e && (e.scrollTop = n), e?.scrollTop ?? 0;
}

var _c = [ {
    act: `party`,
    label: `隊伍`,
    key: `1`
}, {
    act: `bag`,
    label: `背包`,
    key: `2`
}, {
    act: `dex`,
    label: `圖鑑`,
    key: `3`
}, {
    act: `settings`,
    label: `設定`,
    key: `4`
}, {
    act: `menu`,
    label: `手帖`,
    key: `5`
} ], vc = `新手嚮導・米穗`, yc = `你好，旅人！我是晨露鎮的新手嚮導米穗，專門帶剛踏上《伴途》的人快速上手。想先聽哪一段都可以，看完再回來選下一題就好。`, bc = [ {
    id: `start`,
    title: `新手第一步與冒險目標`,
    lines: [ `用鍵盤方向鍵移動。手機上可以按畫面的觸控方向鍵。點地圖上的人，也能在靠近時直接交談。`, `還沒拿到坐騎前，可以按住跑步鍵趕路，預設是轉換鍵。手機或單手操作時，可點畫面旁的步行／跑步小鈕。`, `走到人物旁邊，按空白鍵、互動鍵，或點那個人，就可以交談。`, `從晨露鎮往南走，就會進入「田埂路」。走進草叢，會遇見野生萌伴。`, `田埂路東側支路往北，可以進入礦洞。舊稱大礦洞也是同一處。洞裡有警告牌，北側晶洞有洞監。`, `長期目標是收集十種信物，再一步步挑戰更難的地區。十種信物只能靠擊敗十城最強宮主取得，無法自行打造。` ]
}, {
    id: `catch`,
    title: `怎麼收服野生萌伴`,
    lines: [ `第一種是「走近放籠」。先在戰鬥裡把野生萌伴的生命壓低，再走近放籠。生命越低，成功率越高。`, `第二種是「聲望溝通」。用聲望和互動說服萌伴，讓牠願意跟你同行。`, `圖鑑裡還沒見過的萌伴會是純黑剪影。只要遇見或收服，就會解鎖完整資料。` ]
}, {
    id: `battle`,
    title: `戰鬥、升級與學習新技能`,
    lines: [ `戰鬥時要注意屬性相剋。打贏會得到經驗值，經驗值夠了就會升級。`, `新手推薦挑戰順序：先打田埂路野生萌伴，再挑戰田務，接著進入礦洞，最後才挑戰洞監。`, `田埂路野生萌伴大約等級三到六。田務敵方等級 8–9，建議練度等級 8 以上。礦洞建議等級十以上。洞監建議等級十六。`, `每隻萌伴會隨著等級提升，逐步領悟新招式。最多裝備四招；學滿以後，可以自己決定要不要替換。`, `招式也能隨時在「隊伍」裡調整。`, `多數萌伴在二十級完成一階進化，二階進化多在三十八到四十二級。` ]
}, {
    id: `town`,
    title: `晨露鎮三位幫手怎麼用`,
    lines: [ `育幼師可以免費替全隊萌伴恢復生命，並清除異常狀態。萌伴存放與取出須親自前往各村莊、城市、國家或帝國的育幼院找育幼師辦理。`, `隊伍最多同行六隻。若已滿六隻又成功捕獲，可用手機聯絡育幼師付費代運，不能免費自動寄放。`, `鑄匠會把赤銅原礦這類材料煉成精錠，再做成進階收服籠和冒險護具。十種信物只能靠擊敗十城最強宮主取得，無法自行打造。`, `雜貨商用海貝販售收服夾、洛神茶和便當，也可以一次買好幾件。` ]
}, {
    id: `keys`,
    title: `工具列與聲音設定`,
    lines: [ `鍵盤 1 到 5 依序開啟隊伍、背包、圖鑑、設定與手帖。最右邊的手機可開啟通訊錄、地圖及各地會館。`, `隊伍用來查看夥伴並調整招式。背包用來使用補品、查看材料。圖鑑用來查看見過的萌伴。手帖用來查看說明與進度。`, `設定裡可以把六種聲音分開開關，並調整各自的音量：總音量、背景音樂、腳步聲、萌伴叫聲、戰鬥與技能音效、介面與對話音效。`, `按鍵設定裡可以改跑步鍵。還沒拿到坐騎前，按住跑步鍵就能加快趕路。` ]
} ];

function xc(e) {
    return bc.find(t => t.id === e);
}

function Sc(e = `旅人`) {
    return yc.replace(`旅人`, e);
}

function Cc(e, t = `旅人`) {
    if (e === `all`) return {
        title: `完整導覽`,
        lines: bc.flatMap(e => [ e.title, ...e.lines ]),
        menu: !1
    };
    let n = xc(e);
    return n ? {
        title: n.title,
        lines: n.lines,
        menu: !1
    } : {
        title: vc,
        lines: [ Sc(t) ],
        menu: !0
    };
}

var wc = `旅人`, Tc = [ {
    id: `boy`,
    label: `男生`
}, {
    id: `girl`,
    label: `女生`
} ], Ec = [ {
    id: `traveler`,
    label: `旅人裝`
}, {
    id: `strawhat`,
    label: `草帽田園`
}, {
    id: `cloak`,
    label: `斗篷探險`
}, {
    id: `vest`,
    label: `針織背心`
} ], Dc = [ {
    id: `chestnut`,
    label: `栗棕`,
    hex: `#6b3f2a`
}, {
    id: `ink`,
    label: `烏黑`,
    hex: `#2c2622`
}, {
    id: `honey`,
    label: `蜂蜜金`,
    hex: `#d4a24a`
}, {
    id: `rust`,
    label: `赤茶紅`,
    hex: `#a34a32`
}, {
    id: `pine`,
    label: `松墨綠`,
    hex: `#3d5a45`
}, {
    id: `mist`,
    label: `霧銀藍`,
    hex: `#8aa0b5`
} ], Oc = [ {
    id: `cream`,
    label: `米白`,
    hex: `#f3e2c4`
}, {
    id: `moss`,
    label: `苔綠`,
    hex: `#6f8f62`
}, {
    id: `clay`,
    label: `陶土`,
    hex: `#c46a45`
}, {
    id: `navy`,
    label: `暮藍`,
    hex: `#3d5d78`
}, {
    id: `rose`,
    label: `藕粉`,
    hex: `#d0898a`
}, {
    id: `gold`,
    label: `麥金`,
    hex: `#d4b06a`
} ], kc = {
    gender: `boy`,
    outfit: `traveler`,
    hair: `short`,
    hairColor: `chestnut`,
    face: `round`,
    skin: `warm`,
    body: `standard`,
    hat: `none`,
    hatColor: `gold`,
    shirt: `shirt`,
    shirtColor: `cream`,
    pants: `straight`,
    pantsColor: `navy`,
    shoes: `boots`,
    shoesColor: `clay`,
    pack: `pack`,
    packColor: `clay`
};

new Set(Tc.map(e => e.id));

var Ac = new Set(Ec.map(e => e.id)), jc = new Set(Dc.map(e => e.id)), Mc = new Set(Oc.map(e => e.id));

function Nc(e, t, n) {
    return typeof e == `string` && t.has(e) ? e : n;
}

function Pc(e) {
    return [ ...e.trim() ];
}

function Fc(e) {
    let t = Pc(e ?? ``);
    return t.length ? t.slice(0, 8).join(``) : wc;
}

function Ic(e) {
    return typeof e.outfit == `string` && Ac.has(e.outfit) ? e.outfit : e.hat === `straw` || e.hat === `bucket` ? `strawhat` : e.pack === `cape` || e.pack === `cloak` || e.shirt === `coat` ? `cloak` : e.shirt === `vest` ? `vest` : `traveler`;
}

function Lc(e) {
    let t = e && typeof e == `object` ? e : {}, n = kc, r = t.gender === `girl` ? `girl` : `boy`;
    return {
        ...n,
        gender: r,
        ...(t.studio && typeof t.studio==="object" ? {studio:cleanStudio50(t.studio)} : {}),
        outfit: Ic(t),
        hairColor: Nc(t.hairColor, jc, n.hairColor),
        shirtColor: Nc(t.shirtColor, Mc, n.shirtColor),
        hair: t.hair ?? n.hair,
        face: t.face ?? n.face,
        skin: t.skin ?? n.skin,
        body: t.body ?? n.body,
        hat: t.hat ?? n.hat,
        hatColor: Nc(t.hatColor, Mc, n.hatColor),
        shirt: t.shirt ?? n.shirt,
        pants: t.pants ?? n.pants,
        pantsColor: Nc(t.pantsColor, Mc, n.pantsColor),
        shoes: t.shoes ?? n.shoes,
        shoesColor: Nc(t.shoesColor, Mc, n.shoesColor),
        pack: t.pack ?? n.pack,
        packColor: Nc(t.packColor, Mc, n.packColor)
    };
}

function Rc(e) {
    return {
        ...e
    };
}

function zc(e, t) {
    return e[Math.floor(t() * e.length) % e.length].id;
}

function Bc(e = Math.random) {
    return {
        ...kc,
        gender: zc(Tc, e),
        outfit: zc(Ec, e),
        hairColor: zc(Dc, e),
        shirtColor: zc(Oc, e)
    };
}

function Vc(e) {
    return Dc.find(t => t.id === e)?.hex ?? Dc[0].hex;
}

function Hc(e) {
    return Oc.find(t => t.id === e)?.hex ?? Oc[0].hex;
}

function Uc(e) {
    return e === `chat-input` || e === `name` || e === `hero-name` || e === `phone-text` || e === `catch-nick`;
}

var Wc = `bantu:pace`;

function Gc(e) {
    return e === `skip` ? 0 : e === `fast` ? .5 : 1;
}

function Kc(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        let t = e?.getItem(Wc);
        if (t === `fast` || t === `skip` || t === `normal`) return t;
    } catch {}
    return `normal`;
}

function qc(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(Wc, e);
    } catch {}
}

function Jc(e, t) {
    return e * Gc(t);
}

var Yc = [ `up`, `down`, `left`, `right` ], Xc = class {
    keys=new Set;
    touch=new Set;
    pad=new Set;
    locked=!1;
    held=new Set;
    clearAll() {
        this.keys.clear(), this.touch.clear(), this.pad.clear(), this.held.clear(), this.locked = !0;
    }
    press(e, t = `key`) {
        this.held.add(e), this.locked || this.bucket(t).add(e);
    }
    release(e, t = `key`) {
        this.bucket(t).delete(e), this.held.delete(e), this.unlockIfIdle();
    }
    releaseTouch() {
        this.touch.clear();
        for (let e of [ ...this.held ]) !this.keys.has(e) && !this.pad.has(e) && this.held.delete(e);
        this.unlockIfIdle();
    }
    setPad(e) {
        let t = new Set(e);
        if (this.locked) this.pad.clear(), !t.size && !this.held.size && (this.locked = !1); else {
            this.pad.clear();
            for (let e of t) this.pad.add(e);
        }
    }
    heldDir() {
        if (this.locked) return null;
        for (let e of Yc) if (this.pad.has(e)) return e;
        for (let e of Yc) if (this.keys.has(e)) return e;
        for (let e of Yc) if (this.touch.has(e)) return e;
        return null;
    }
    unlockIfIdle() {
        this.held.size || this.keys.size || this.touch.size || this.pad.size || (this.locked = !1);
    }
    resumeHeld() {
        this.locked = !1, this.keys.clear(), this.touch.clear(), this.pad.clear();
        for (let e of this.held) this.keys.add(e);
    }
    releaseLock() {
        this.locked = !1;
    }
    bucket(e) {
        return e === `touch` ? this.touch : e === `pad` ? this.pad : this.keys;
    }
}, Zc = new Map, Qc = new Set;

function $c(e) {
    let t = new Image;
    return t.decoding = `async`, C45.paint(t,e), Zc.set(e, t), t;
}

function el(e) {
    return typeof Image > `u` ? null : Zc.get(e) ?? $c(e);
}

function tl(e) {
    let t = Zc.get(e) ?? el(e);
    return t && t.complete && t.naturalWidth > 0 ? t : null;
}

function nl(e) {
    let t = Zc.get(e);
    return !!t && Qc.has(e) && t.complete && t.naturalWidth > 0;
}

function rl(e) {
    Zc.delete(e), Qc.delete(e);
}

function il(e) {
    return e.complete && e.naturalWidth > 0 ? Promise.resolve() : new Promise((t, n) => {
        let r = () => {
            a(), t();
        }, i = () => {
            a(), n(Error(`圖檔下載失敗`));
        }, a = () => {
            e.removeEventListener(`load`, r), e.removeEventListener(`error`, i);
        };
        e.addEventListener(`load`, r), e.addEventListener(`error`, i);
    });
}

async function al(e) {
    let t = el(e);
    if (!t || (await il(t), !(t.complete && t.naturalWidth > 0)) || (typeof t.decode == `function` && await t.decode(), 
    !(t.complete && t.naturalWidth > 0))) throw Error(`圖檔下載失敗`);
    return Qc.add(e), t;
}

async function ol(e, t = 2) {
    let n;
    for (let r = 0; r <= t; r++) try {
        return nl(e) ? Zc.get(e) : (r > 0 && rl(e), await al(e));
    } catch (t) {
        n = t, rl(e);
    }
    throw n instanceof Error ? n : Error(`圖檔下載失敗`);
}

function sl(e) {
    let t = [ ...new Set(e.filter(Boolean)) ];
    return t.length > 0 && t.every(e => nl(e));
}

async function cl(e, t) {
    let n = [ ...new Set(e.filter(Boolean)) ], r = [], i = 0;
    return t?.(0, n.length), await Promise.all(n.map(async e => {
        try {
            await ol(e);
        } catch {
            r.push(e);
        } finally {
            i += 1, t?.(i, n.length);
        }
    })), r;
}

var ll = [ `mishu`, `nanny`, `smith`, `shopkeep` ], ul = {
    mishu: `./portraits/portrait_mihui.png`,
    nanny: `./portraits/portrait_healer.png`,
    smith: `./portraits/portrait_smith.png`,
    shopkeep: `./portraits/portrait_shop.png`
}, dl = {
    mishu: `新手嚮導・米穗`,
    nanny: `育幼師`,
    smith: `鑄匠`,
    shopkeep: `雜貨商`
};

function fl(e) {
    return ll.includes(e);
}

function pl(e) {
    return fl(e) ? ul[e] : ``;
}

function ml(e) {
    return fl(e) ? dl[e] : ``;
}

function hl(e, t = !1) {
    return e === `nanny` ? t ? [ {
        act: `npc-daycare`,
        label: `辦理存放與取出`
    }, {
        act: `close`,
        label: `結束對話`
    } ] : [ {
        act: `npc-heal`,
        label: `替全隊免費治療`
    }, {
        act: `npc-daycare`,
        label: `辦理存放與取出`
    }, {
        act: `close`,
        label: `結束對話`
    } ] : e === `smith` ? [ {
        act: `npc-forge`,
        label: `打開鑄造台`
    }, {
        act: `close`,
        label: `結束對話`
    } ] : e === `shopkeep` ? [ {
        act: `npc-shop`,
        label: `打開雜貨店`
    }, {
        act: `close`,
        label: `結束對話`
    } ] : [ {
        act: `close`,
        label: `結束對話`
    } ];
}

var gl = `好了，大家的體力都回來了，異常狀態也清除了。路上小心，累了再來找我。`, _l = {}, vl = {}, yl = {
    lake: `./assets/scenes/battle_bg_lake.webp`,
    valley: `./v45/art/battle.webp`,
    cave: `./v45/art/cave-battle.webp`,
    farm: `./assets/scenes/battle_bg_farm.webp`,
    track: `./assets/scenes/battle_bg_track.webp`
}, bl = {
    player: `./assets/walk-cycles/player.webp`,
    mishu: `./assets/walk-cycles/misui.webp`,
    nanny: `./assets/walk-cycles/yuyou.webp`,
    smith: `./assets/walk-cycles/zhujiang.webp`,
    shopkeep: `./assets/walk-cycles/zahuo.webp`,
    g1n: `./assets/walk-cycles/field_hand.webp`,
    poach: `./assets/walk-cycles/cage_vendor.webp`,
    g9n: `./assets/walk-cycles/cave_warden.webp`
}, xl = {
    mishu: `./assets/scenes/npc_misui.webp`,
    nanny: `./assets/scenes/npc_yuyou.webp`,
    smith: `./assets/scenes/npc_zhujiang.webp`,
    shopkeep: `./assets/scenes/npc_zahuo.webp`,
    villager: `./assets/scenes/npc_villager.webp`
}, Sl = [ `./assets/scenes/hero_m_traveler.webp`, `./assets/scenes/hero_m_strawhat.webp`, `./assets/scenes/hero_m_cloak.webp`, `./assets/scenes/hero_m_vest.webp`, `./assets/scenes/hero_f_traveler.webp`, `./assets/scenes/hero_f_strawhat.webp`, `./assets/scenes/hero_f_cloak.webp`, `./assets/scenes/hero_f_vest.webp` ], Cl = [...new Set([ae.narrator.portrait, ...ae.cast.map(actor => actor.portrait)])];

function wl(e) {
    let t = Lc(typeof e == `string` || e === void 0 ? {
        gender: e === `girl` ? `girl` : `boy`
    } : e);
    return `./assets/scenes/hero_${t.gender === `girl` ? `f` : `m`}_${t.outfit}.webp`;
}

function Tl(e) {
    return xl[e] ?? xl.villager;
}

function El(e) {
    let t = [], n = _l[e.mapId];
    n && t.push(n);
    let r = vl[e.mapId];
    r && t.push(r);
    for (let n of e.npcs) {
        let e = bl[n.id];
        e ? t.push(e) : t.push(Tl(n.id));
        let r = pl(n.id);
        r && t.push(r);
    }
    t.push(...Sl, wl({
        gender: e.gender === `girl` ? `girl` : `boy`,
        outfit: e.outfit
    }), yl.lake, yl.valley, yl.cave, yl.farm, yl.track, ...Cl);
    for (let n of e.partyArt) n && t.push(n);
    return [ ...new Set(t) ];
}

function Dl(e, t, n = !1) {
    return t <= 0 ? n ? `正在準備場景…` : `正在更新遊戲資源…` : n ? `正在準備場景（${e}／${t}）…` : `正在下載場景與角色貼圖（${e}／${t}）…`;
}

function Ol(e, t) {
    return t <= 0 ? 0 : Math.max(0, Math.min(100, Math.round(e / t * 100)));
}

var V = 256, kl = 244, Al = 232, jl = {
    down: 0,
    left: 1,
    right: 2,
    up: 3
}, Ml = new Map;

function Nl(e) {
    return el(e), tl(e);
}

function Pl(e) {
    let t = e.replace(`#`, ``);
    return {
        r: parseInt(t.slice(0, 2), 16),
        g: parseInt(t.slice(2, 4), 16),
        b: parseInt(t.slice(4, 6), 16)
    };
}

function Fl(e, t, n) {
    let r = e / 255, i = t / 255, a = n / 255, o = Math.max(r, i, a), s = Math.min(r, i, a), c = (o + s) / 2;
    if (o === s) return {
        h: 0,
        s: 0,
        l: c
    };
    let l = o - s, u = c > .5 ? l / (2 - o - s) : l / (o + s), d = 0;
    return d = o === r ? (i - a) / l + (i < a ? 6 : 0) : o === i ? (a - r) / l + 2 : (r - i) / l + 4, 
    {
        h: d / 6,
        s: u,
        l: c
    };
}

function Il(e, t, n) {
    if (t === 0) {
        let e = Math.round(n * 255);
        return {
            r: e,
            g: e,
            b: e
        };
    }
    let r = (e, t, n) => {
        let r = n;
        return r < 0 && (r += 1), r > 1 && --r, r < 1 / 6 ? e + (t - e) * 6 * r : r < .5 ? t : r < 2 / 3 ? e + (t - e) * (2 / 3 - r) * 6 : e;
    }, i = n < .5 ? n * (1 + t) : n + t - n * t, a = 2 * n - i;
    return {
        r: Math.round(r(a, i, e + 1 / 3) * 255),
        g: Math.round(r(a, i, e) * 255),
        b: Math.round(r(a, i, e - 1 / 3) * 255)
    };
}

function Ll(e, t, n) {
    return (.2126 * e + .7152 * t + .0722 * n) / 255;
}

function Rl(e, t, n) {
    return Ll(e, t, n) < .28 && (e + t + n) / 3 < 78;
}

function zl(e, t, n, r, i, a) {
    if (r < i || r > a) return !1;
    let o = Ll(e, t, n);
    return o < .34 || o > .9 && Math.abs(e - t) < 18 && Math.abs(t - n) < 22;
}

function Bl(e) {
    let t = V, n = 0;
    for (let r = 0; r < V; r++) for (let i = 0; i < V; i++) (e[(r * V + i) * 4 + 3] ?? 0) < 16 || (r < t && (t = r), 
    r > n && (n = r));
    return n < t ? {
        top: 16,
        bot: 240
    } : {
        top: t,
        bot: n
    };
}

function Vl(e, t, n, r) {
    let i = Fl(e, t, n), a = Pl(r), o = Fl(a.r, a.g, a.b), s = Il(o.h, Math.min(.62, o.s * .72 + i.s * .22), i.l);
    return {
        r: Math.round(s.r * .72 + e * .28),
        g: Math.round(s.g * .72 + t * .28),
        b: Math.round(s.b * .72 + n * .28)
    };
}

function Hl(e, t, n, r) {
    let i = Ll(e, t, n), a = e - n, o = Math.max(e, t, n) - Math.min(e, t, n);
    return r < .46 && a > 18 && e >= t - 4 && i > .16 && i < .52 && o > 18 && t < 150;
}

function Ul(e, t, n, r) {
    if (r < .34 || r > .86) return !1;
    let i = Ll(e, t, n);
    if (e - n > 36 && e > 150 && t > 110 && i > .42) return !1;
    let a = Math.max(e, t, n) - Math.min(e, t, n);
    return i > .2 && i < .88 && a > 12;
}

function Wl(e, t, n) {
    let r = wl(e), i = [ r, t, n, e.hairColor, e.shirtColor ].join(`|`), a = Ml.get(i);
    if (a) return a;
    let o = Nl(r);
    if (!o || typeof document > `u`) return null;
    let s = document.createElement(`canvas`);
    s.width = V, s.height = V;
    let c = s.getContext(`2d`);
    if (!c) return null;
    c.drawImage(o, n * V, t * V, V, V, 0, 0, V, V);
    let l = e.hairColor !== `chestnut`, u = e.shirtColor !== `cream`;
    if (l || u) {
        let t = c.getImageData(0, 0, V, V), n = t.data, r = Bl(n), i = r.top + Math.round((r.bot - r.top) * .4), a = Math.max(1, r.bot - r.top);
        for (let t = 0; t < n.length; t += 4) {
            if ((n[t + 3] ?? 0) < 16) continue;
            let o = n[t] ?? 0, s = n[t + 1] ?? 0, c = n[t + 2] ?? 0, d = Math.floor(t / 4 / V);
            if (Rl(o, s, c) || zl(o, s, c, d, r.top, i)) continue;
            let f = (d - r.top) / a, p = null;
            l && Hl(o, s, c, f) ? p = Vl(o, s, c, Vc(e.hairColor)) : u && Ul(o, s, c, f) && (p = Vl(o, s, c, Hc(e.shirtColor))), 
            p && (n[t] = p.r, n[t + 1] = p.g, n[t + 2] = p.b);
        }
        c.putImageData(t, 0, 0);
    }
    return Ml.set(i, s), s;
}

function Gl(e) {
    return e === 1 ? 1 : e === 3 ? 2 : 0;
}

function Kl(e, t, n, r, i, a, o, s = !1, c = 0) {
    Nl(wl(t));
    let l = Wl(t, jl[n] ?? 0, Gl(r));
    if (!l) return;
    e.save(), e.imageSmoothingEnabled = !0;
    let u = s ? n === `left` ? -3 : n === `right` ? 3 : 0 : 0, d = a - o / V * kl;
    if (!s) {
        e.drawImage(l, i - o / 2 + u, d, o, o), e.restore();
        return;
    }
    let f = o * .34;
    e.drawImage(l, 0, 0, l.width, l.height * .34, i - o / 2, d, o, f), e.save(), e.beginPath(), 
    e.rect(i - o / 2 - 8, d + f - 2, o + 16, o - f + 4), e.clip();
    let p = n === `left` ? -Math.round(o * .08) : n === `right` ? Math.round(o * .08) : 0;
    e.transform(1, 0, n === `left` ? .16 : n === `right` ? -.16 : 0, 1, p, 0), e.drawImage(l, i - o / 2 + u, d, o, o), 
    e.restore(), e.restore();
}

function ql(e, t) {
    return e - t / V * Al;
}

function Jl(e, t, n) {
    for (let n of t) if (n.prefix && e.startsWith(n.prefix)) return {
        name: n.name,
        portrait: n.portrait,
        text: e.slice(n.prefix.length)
    };
    return {
        name: n.name,
        portrait: n.portrait,
        text: e
    };
}

var Yl = [ {
    id: `all`,
    label: `全部`
}, {
    id: `world`,
    label: `世界`
}, {
    id: `zone`,
    label: `地區`
}, {
    id: `system`,
    label: `系統`
} ];

function Xl(e = new Date) {
    return `[${String(e.getHours()).padStart(2, `0`)}:${String(e.getMinutes()).padStart(2, `0`)}]`;
}

function Zl(e, t = new Date) {
    return {
        channel: `system`,
        from: `系統`,
        text: e,
        stamp: Xl(t)
    };
}

function Ql(e, t, n = new Date, r = `旅人`) {
    return {
        channel: t,
        from: r,
        text: e.trim(),
        stamp: Xl(n)
    };
}

function $l(e, t) {
    return t === `all` ? e : e.filter(e => e.channel === t);
}

function eu(e) {
    return `${e.stamp} ${e.from}：${e.text}`;
}

function tu(e) {
    return e === `chat-input`;
}

function nu(e, t, n) {
    return !e || n ? !1 : t === `world` || t === `networld`;
}

var ru = .65, iu = `bantu:chat`, au = `bantu:chat-open`;

function ou(e, t) {
    let n = Math.min(336, Math.max(260, Math.round(e * .28)));
    return su({
        x: 12,
        y: Math.max(96, t - 188 - 92),
        w: n,
        h: 188
    }, e, t, !1);
}

function su(e, t, n, r) {
    let i = Math.max(1, t), a = Math.max(1, n);
    if (r) {
        let t = Math.min(88, i), n = Math.min(36, a);
        return {
            x: Math.max(8, Math.min(i - t - 8, e.x)),
            y: Math.max(8, Math.min(a - n - 8, e.y)),
            w: t,
            h: n
        };
    }
    let o = Math.max(260, Math.min(i, i * ru)), s = Math.max(140, Math.min(a, a * ru)), c = Math.min(o, Math.max(Math.min(260, i), e.w)), l = Math.min(s, Math.max(Math.min(140, a), e.h));
    return {
        x: Math.max(0, Math.min(i - c, e.x)),
        y: Math.max(0, Math.min(a - l, e.y)),
        w: c,
        h: l
    };
}

function cu(e, t, n, r, i, a) {
    if (t === `se`) return su({
        ...e,
        w: e.w + n,
        h: e.h + r
    }, i, a, !1);
    let o = e.h - r, s = su({
        x: e.x,
        y: e.y,
        w: e.w + n,
        h: o
    }, i, a, !1), c = e.y + (e.h - s.h);
    return su({
        ...s,
        y: c
    }, i, a, !1);
}

function lu(e, t, n) {
    let r = ou(t, n);
    try {
        let i = e.getItem(iu);
        if (!i) return r;
        let a = JSON.parse(i);
        return [ a.x, a.y, a.w, a.h ].every(e => typeof e == `number` && Number.isFinite(e)) ? su({
            x: a.x,
            y: a.y,
            w: a.w,
            h: a.h
        }, t, n, !1) : r;
    } catch {
        return r;
    }
}

function uu(e, t) {
    e.setItem(iu, JSON.stringify(t));
}

function du(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        let t = e?.getItem(au);
        if (t === `1`) return !0;
        if (t === `0`) return !1;
    } catch {}
    return !1;
}

function fu(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(au, e ? `1` : `0`);
    } catch {}
}

var pu = {
    x: 25,
    y: 7,
    name: `水車`
}, mu = {
    x: 3,
    y: 7,
    flag: `found_side_bloom`,
    item: `nest_fiber`
}, hu = {
    x: 8,
    y: 7
}, gu = {
    x: 10,
    y: 6
}, _u = {
    x: 5,
    y: 7
};

function vu(e, t, n) {
    let r = 2166136261, i = e + `:` + t + `,` + n;
    for (let e = 0; e < i.length; e++) r = Math.imul(r ^ i.charCodeAt(e), 16777619);
    return r >>> 0;
}

function yu(e, t, n) {
    return vu(e, t, n) % 4;
}

function bu(e, t) {
    return (e * 3 + t * 5) % 3;
}

function xu(e, t, n = 0) {
    return (e * 17 + t * 29 + n * 13) % 97 / 97;
}

function Su(e, t, n) {
    return e === `bay-town` && t === mu.x && n === mu.y;
}

function Cu(e, t, n) {
    return e === `bay-town` && t === hu.x && n === hu.y;
}

function wu(e, t, n) {
    return e === `field-route` ? t === gu.x && n === gu.y ? `empty` : t === _u.x && n === _u.y ? `ripe` : `` : ``;
}

function Tu(e) {
    let t = [];
    for (let n of e) t[t.length - 1] !== n && t.push(n);
    return t;
}

function Eu() {
    return [ `節奏說明：金色圓環對準時按下，成功率會提高。`, `完美約在正中前後很短的時間，良好稍寬一些。`, `過早或過晚不會提高倍率。第一次可以先看示範，不消耗道具。` ];
}

function Du(e) {
    let t = Math.round(Math.max(0, Math.min(1, e.cageChance)) * 100), n = Math.round(Math.max(0, Math.min(1, e.bondChance)) * 100);
    return [ `成本比較：放籠 ` + t + `％／夾 ` + e.clip + `，溝通 ` + n + `％／食物 ` + e.food + `，各耗一回合。預覽不扣道具。` ];
}

function Ou(e) {
    return e === `burn` ? `灼傷：每回合結束會再失去一些生命。` : e === `poison` ? `中毒：每回合結束會再失去一些生命。` : e === `chill` ? `冰寒：行動會變慢，出手較不容易搶先。` : `目前沒有異常狀態。`;
}

function ku(e) {
    return e === `bay-town` ? {
        level: `建議等級 1 以上`,
        road: `東邊石板路通往田埂路`,
        thumb: `城鎮縮圖：石板路、雙店與東出口`
    } : e === `field-route` ? {
        level: `建議等級 4 以上`,
        road: `北回晨露鎮，東側支路往北進礦洞`,
        thumb: `田埂縮圖：木橋、水渠與東側礦洞口`
    } : e === `cave-ore` ? {
        level: `建議等級 10 以上`,
        road: `南回田埂路`,
        thumb: `礦洞縮圖：軌道、道岔與北端試煉台`
    } : {
        level: `後續版本`,
        road: `尚未開放`,
        thumb: `未開放縮圖：地貌輪廓與鎖頭`
    };
}

function Au(e) {
    return Math.max(0, 3 - e);
}

function ju(e) {
    return e.cage > 0 ? `走近放籠（收服夾 ×${e.clip}｜捕獲籠 ×${e.cage}）` : `走近放籠（收服夾 ×${e.clip}）`;
}

function Mu(e) {
    return `聲望溝通（食物 ×${e.food}｜剩 ${Au(e.tries)} 次）`;
}

function Nu() {
    return `先削弱再放籠，溝通可用食物或音樂。取消不消耗道具。`;
}

function Pu(e, t = [], n = ``) {
    let r = t.length ? `<div class="catchpreview">${t.map(e => `<p>${e}</p>`).join(``)}</div>` : ``, i = e.cageChance != null && e.bondChance != null ? `<div class="catchmain">${Hi({
        cageChance: e.cageChance,
        bondChance: e.bondChance,
        clip: e.clip,
        food: e.food,
        bento: e.bento ?? 0,
        tries: e.tries
    }).map(e => `<p>${e}</p>`).join(``)}${Vi(e.cageChance)}${Du({
        cageChance: e.cageChance,
        bondChance: e.bondChance,
        clip: e.clip,
        food: e.food,
        tries: e.tries
    }).map(e => `<p>${e}</p>`).join(``)}</div><p class="catchfood">${Ui(e.food)}</p>` : ``, a = n ? `<button data-act="catch-again">再用上次工具</button>` : ``;
    return `<div class="catchmenu"><p class="catchnote">${Nu()}</p>${i}${r}${a}<button data-act="catch-cage">${ju(e)}</button><button data-act="catch-bond">${Mu(e)}</button><button data-act="battle-main">返回</button></div>`;
}

function Fu(e) {
    return !e || vs(e) ? !1 : e.category === `healing` || e.category === `status` || e.category === `capture` || !!(e.effect.healHp || e.effect.healPercent || e.effect.fullHeal || e.effect.cureStatus || e.effect.catchPower);
}

function Iu(e) {
    return e === `burn` ? `灼傷` : e === `poison` ? `中毒` : e === `chill` ? `冰寒` : `無異常`;
}

function Lu(e) {
    let t = e.hp <= 0 ? `已倒下，不能換上` : e.active ? `出戰中` : `可換上`;
    return `<span class="switchname">${e.name}</span><span class="switchhp">生命 ${Math.max(0, e.hp)}／${e.max}</span><span class="switchmeta"><b>等級 ${e.level}</b><b>${Iu(e.status)}</b><b>${t}</b></span>`;
}

function Ru(e, t) {
    return e === `fight` && t.moveCount <= 0 ? `沒有可用招式` : e === `bag` && t.bagCount <= 0 ? `沒有戰鬥道具` : e === `party` && t.healthyBench <= 0 ? `沒有可換上的萌伴` : e === `catch` && !t.wild ? `人物對戰不能收服` : (e === `run` && t.wild, 
    ``);
}

function zu(e) {
    let t = [ `${e.name}想和你對戰。` ], n = e.enemyMax ?? Math.max(1, e.suggestLevel - (e.id === `g1` ? 0 : 1)), r = e.enemyMin ?? n, i = r === n ? `敵方等級 ${n}` : `敵方等級 ${r}–${n}`;
    return e.hard || e.id === `g9` ? (t.push(`高難度試煉警示：洞監的隊伍較強，${i}，建議等級 ${e.suggestLevel}，建議練度等級 ${e.suggestLevel}。`), 
    e.partyNote && t.push(e.partyNote), t.push(`要接受挑戰，還是先去準備？`)) : (t.push(`${i}，建議練度等級 ${e.suggestLevel} 以上。`), 
    e.partyNote && t.push(e.partyNote), t.push(`風險：等級落差過大時容易被打倒，可以先離開準備。`), t.push(`要接受對戰，還是稍後再來？`)), 
    t;
}

var Bu = `接受對戰`, Vu = `稍後再來`, Hu = `先去準備（暫不開戰）`, Uu = {
    enemyMin: 8,
    enemyMax: 9,
    recommend: 8
};

function Wu(e) {
    if (e.id === `g1`) return {
        ...Uu
    };
    let t = e.party.map(e => e.level), n = Math.max(1, Math.min(...t, 1)), r = Math.max(1, ...t);
    return {
        enemyMin: n,
        enemyMax: r,
        recommend: r + 1
    };
}

function Gu(e, t) {
    return Math.max(960, e, t);
}

function Ku(e) {
    return e === `cave-ore` ? `#2c2824` : e === `field-route` ? `#4d7a3c` : `#3f6d3a`;
}

var qu = {
    x: 27,
    y: 2
}, Ju = [ `bay-town`, `coral-town`, `capital`, `lantern-town`, `temple-town`, `salt-isle` ], Yu = [ `新手推薦挑戰順序：先由易到難，不要一次跳太遠。`, `一、田埂路野生萌伴，等級大約三到六，適合剛出鎮練習。`, `二、田務對戰，敵方等級 8–9，建議練度等級 8 以上。`, `三、礦洞野生萌伴，等級大約八到十二，建議等級十以上再進入。`, `四、洞監試煉，隊伍較強，建議等級十六再挑戰。` ];

function Xu() {
    return `前方是礦洞入口。建議等級十以上，洞裡的野生萌伴大約等級八到十二。`;
}

function Zu(e) {
    let t = [ `礦洞入口。洞裡的野生萌伴大約等級八到十二。`, `建議等級十以上再進入，避免等級落差過大被打倒。` ];
    return e > 0 && e < 10 ? t.push(`目前出戰萌伴等級 ${e}，低於建議等級十。`) : e >= 10 && t.push(`目前出戰萌伴等級 ${e}，已達建議等級。`), 
    t.push(`守望試煉要先完成田埂路的田務。田務還沒完成，也可以先進礦洞自由探索。`), t.push(`要進入礦洞，還是先回去準備？`), t;
}

var Qu = `進入礦洞`, $u = `先回去準備`;

function ed(e, t, n) {
    return e === `field-route` && Math.abs(t - qu.x) + Math.abs(n - qu.y) <= 2;
}

function td(e, t, n) {
    if (!e) return 0;
    if (e.effect.fullHeal) return Math.max(0, n - t);
    if (e.effect.healHp) return Math.max(0, Math.min(e.effect.healHp, n - t));
    if (e.effect.healPercent) {
        let r = Math.max(1, Math.floor(n * e.effect.healPercent));
        return Math.max(0, Math.min(r, n - t));
    }
    return 0;
}

function nd(e, t, n) {
    let r = td(e, t, n), i = [ `${e.name}預計恢復 ${r} 點生命。`, `目前生命 ${Math.max(0, t)}／${n}，生命上限 ${n}。`, `使用後會消耗本回合。` ];
    return e.effect.cureStatus && i.push(`同時會清除異常狀態。`), r <= 0 && !e.effect.cureStatus && i.push(`目前生命已滿，使用後不會再增加。`), 
    i;
}

function rd(e) {
    if (!e.weak) return [];
    let t = e.mineTypeNames.filter(Boolean).join(`、`) || `目前屬性`, n = e.foeTypeNames.filter(Boolean).join(`、`) || `對方屬性`, r = e.goodNames.filter(Boolean).join(`、`) || `剋制屬性`;
    return [ `這場屬性不利。我方是${t}，對方是${n}。`, `建議換上屬性較有利的萌伴，或改用有效招式。`, `較有效的屬性：${r}。` ];
}

function id(e, t) {
    return t > 0 && e > 0 && e / t < .25;
}

function ad(e) {
    let t = Math.max(1, Math.min(3, e));
    return [ `目前星級 ${t}，屬於${t === 1 ? `初階` : t === 2 ? `成長階` : `完成階`}。`, `星級表示這隻萌伴的成長階段，不是另一套獨立數值。`, `等級提升與進化會讓生命與能力跟著成長。星級越高，通常代表已走到較後面的成長階段。`, `實際強弱仍要看等級、招式與屬性相剋。` ];
}

function od(e) {
    let t = e.trainerName ? `敗給${e.trainerName}` : `野生對戰落敗`, n = [];
    e.foeLevel - e.youLevel >= 3 && n.push(`等級差`), e.typeWeak && n.push(`屬性不利`), e.hpRatio <= .25 && n.push(`血量見底`), 
    n.length || n.push(`血量見底`);
    let r = [];
    return n.includes(`等級差`) && r.push(`先去附近練等，把出戰萌伴等級拉近再挑戰。`), n.includes(`屬性不利`) && r.push(`換上屬性較有利的萌伴，或改用剋制對方的招式。`), 
    n.includes(`血量見底`) && r.push(`出發前補齊洛神茶或便當，戰鬥中及早補給。`), {
        causes: n,
        lines: [ `戰敗原因：${t}。本次主因是${n.join(`、`)}。`, `改善建議：${r.join(``)}` ]
    };
}

function sd(e, t) {
    let n = new Map(t.map(e => [ e.id, e ])), r = new Set(Ju);
    if (r.has(e) && n.get(e)) {
        let t = n.get(e);
        return {
            map: t.id,
            x: t.spawn.x,
            y: t.spawn.y,
            name: t.name
        };
    }
    let i = new Set([ e ]), a = [ e ];
    for (;a.length; ) {
        let e = a.shift(), t = n.get(e);
        if (t) {
            for (let e of t.exits) if (e.map && !i.has(e.map)) {
                if (i.add(e.map), r.has(e.map)) {
                    let t = n.get(e.map);
                    if (t) return {
                        map: t.id,
                        x: t.spawn.x,
                        y: t.spawn.y,
                        name: t.name
                    };
                }
                a.push(e.map);
            }
        }
    }
    let o = n.get(`bay-town`);
    return {
        map: `bay-town`,
        x: o?.spawn.x ?? 16,
        y: o?.spawn.y ?? 12,
        name: o?.name ?? `晨露鎮`
    };
}

function cd(e) {
    return `已依最近治療點回到${e}，全隊體力恢復，並已下馬改為步行。`;
}

function ld(e) {
    let t = e?.id ?? ``, n = e?.kind;
    return t === `cave-ore` ? `track` : t === `cave` || n === `cave` ? `cave` : t === `field-route` ? `farm` : n === `sea` || n === `underwater` || t === `coast-route` || t === `sea-lane` ? `lake` : `valley`;
}

function ud(e) {
    let t = ld(e);
    return t === `cave` || t === `track` ? `cave` : t === `lake` ? `lake` : e?.kind === `town` ? `town` : `field`;
}

function dd(e) {
    let t = ld(e);
    return t === `track` ? yl.track : t === `cave` ? yl.cave : t === `lake` ? yl.lake : t === `farm` ? yl.farm : yl.valley;
}

var fd = 1280, pd = 720;

function md(e) {
    fd = e.canvas?.width || 1280, pd = e.canvas?.height || 720;
}

function H(e, t, n) {
    return e > -n * 2 && t > -n * 2 && e < fd + n * 2 && t < pd + n * 2;
}

function U(e, t, n) {
    return e.rows[n]?.[t] ?? ``;
}

function hd(e, t, n, r, i) {
    e.strokeStyle = i % 2 ? `rgba(132, 108, 72, 0.28)` : `rgba(168, 140, 96, 0.22)`, 
    e.lineWidth = 1.2, e.beginPath(), e.moveTo(t + r * (.18 + i % 3 * .08), n + r * .42), 
    e.lineTo(t + r * (.46 + i % 4 * .06), n + r * (.5 + i % 2 * .08)), e.stroke(), i % 3 == 0 && (e.fillStyle = `rgba(120, 96, 64, 0.16)`, 
    e.fillRect(t + r * .62, n + r * .58, r * .16, 2));
}

function gd(e, t, n, r) {
    e.fillStyle = `#6b4226`, e.fillRect(t + r * .38, n + r * .18, r * .22, r * .7), 
    e.fillStyle = `#8a5a32`, e.fillRect(t + r * .12, n + r * .38, r * .76, r * .12);
}

function _d(e, t, n, r, i) {
    e.fillStyle = `rgba(28, 24, 16, 0.28)`, e.fillRect(t + r * .42, n + r * .78, r * .18, 4), 
    e.fillStyle = `#5a3820`, e.fillRect(t + r * .46, n + r * .42, r * .08, r * .4), 
    e.fillStyle = `#f4e2b4`, e.fillRect(t + r * .08, n + r * .08, r * .84, r * .38), 
    e.strokeStyle = `#6b4226`, e.lineWidth = 2, e.strokeRect(t + r * .08, n + r * .08, r * .84, r * .38), 
    e.fillStyle = `#3d2a18`, e.font = `700 ${Math.max(11, Math.round(r * .22))}px "Noto Sans TC", sans-serif`, 
    e.textAlign = `center`, e.textBaseline = `middle`, i.forEach((i, a) => {
        e.fillText(i, t + r * .5, n + r * (.18 + a * .16));
    });
}

function vd(e, t, n, r, i, a, o) {
    if (t.id !== `bay-town`) return;
    for (let [t, a] of [ [ 16, 15 ], [ 17, 15 ], [ 19, 15 ], [ 20, 15 ], [ 21, 15 ], [ 22, 15 ], [ 16, 16 ], [ 17, 16 ], [ 19, 16 ], [ 20, 16 ], [ 21, 16 ], [ 22, 16 ] ]) {
        let o = t * i - n, s = a * i - r;
        H(o, s, i) && hd(e, o, s, i, t + a);
    }
    for (let t = 11; t <= 14; t++) {
        let a = 26 * i - n, o = t * i - r;
        H(a, o, i) && (e.fillStyle = `#7faf58`, e.fillRect(a, o, i, i), e.fillStyle = `rgba(90, 130, 70, 0.35)`, 
        e.fillRect(a + 4, o + i * .6, i - 8, 6));
    }
    for (let t of [ {
        x: 25,
        y: 6
    }, {
        x: 26,
        y: 6
    } ]) {
        let a = t.x * i - n, o = t.y * i - r;
        H(a, o, i) && gd(e, a, o, i);
    }
    if (a && `naturalWidth` in a) {
        let o = a, s = t.rows[0]?.length ?? 32, c = t.rows.length || 18, l = o.naturalWidth / s, u = o.naturalHeight / c;
        for (let t of [ {
            x: 4.2,
            y: 10.4,
            w: 5.2,
            h: 4.6
        }, {
            x: 21.1,
            y: 10.5,
            w: 4.6,
            h: 4.5
        } ]) {
            let a = t.x * i - n, s = t.y * i - r;
            e.fillStyle = `#86b45c`, e.fillRect(a - i * .15, s - i * .1, t.w * i + i * .3, t.h * i + i * .15);
            let c = t.w * i * 1.18, d = t.h * i * 1.18, f = t.x * i - n - (c - t.w * i) / 2, p = t.y * i - r - (d - t.h * i) * .72;
            e.drawImage(o, t.x * l, t.y * u, t.w * l, t.h * u, f, p, c, d);
        }
    }
    e.fillStyle = `rgba(214, 196, 150, 0.0)`;
    let s = 15 * i - n;
    e.fillStyle = `rgba(232, 214, 168, 0.18)`, e.fillRect(s, 0 - r, i * 3.2, t.rows.length * i);
}

function yd(e, t, n, r, i) {
    if (t.id !== `field-route`) return;
    for (let a = 0; a < t.rows.length; a++) {
        let o = t.rows[a] ?? ``;
        for (let s = 0; s < o.length; s++) {
            let c = o[s] ?? ``, l = s * i - n, u = a * i - r;
            if (H(l, u, i)) {
                if (c === `r` || c === `g`) {
                    let n = U(t, s - 1, a) !== c || U(t, s + 1, a) !== c || U(t, s, a - 1) !== c || U(t, s, a + 1) !== c;
                    e.fillStyle = n ? `rgba(92, 132, 58, 0.28)` : `rgba(48, 96, 42, 0.22)`, e.fillRect(l + (n ? 2 : 0), u + (n ? 2 : 0), i - (n ? 4 : 0), i - (n ? 4 : 0));
                    for (let t = 0; t < 7; t++) {
                        let r = (s * 13 + a * 7 + t * 5) % 9 / 9, o = n ? .42 + (s + t) % 4 * .08 : .62;
                        e.strokeStyle = t % 2 ? `rgba(46, 96, 40, 0.8)` : `rgba(78, 124, 50, 0.72)`, e.lineWidth = 2, 
                        e.beginPath(), e.moveTo(l + i * (.12 + r * .76), u + i * .86), e.lineTo(l + i * (.16 + r * .7), u + i * (.86 - o)), 
                        e.stroke();
                    }
                }
                if (c === `~`) {
                    let n = U(t, s - 1, a) !== `~`, r = U(t, s + 1, a) !== `~`;
                    e.fillStyle = `#8d8474`, n && e.fillRect(l, u, i * .16, i), r && e.fillRect(l + i * .84, u, i * .16, i);
                }
                c === `=` && (e.fillStyle = `rgba(40, 32, 20, 0.28)`, e.fillRect(l, u + i * .72, i, i * .22), 
                e.fillStyle = `#8a5a32`, e.fillRect(l + 2, u + i * .18, i - 4, i * .58), e.strokeStyle = `#5a3820`, 
                e.strokeRect(l + 3, u + i * .12, i - 6, 4), e.strokeRect(l + 3, u + i * .78, i - 6, 4), 
                e.fillStyle = `#d8c49a`, e.fillRect(l + 6, u + i * .28, 3, 3), e.fillRect(l + i - 10, u + i * .28, 3, 3), 
                e.fillStyle = `#6b4226`, e.fillRect(l + 4, u + i * .7, 5, i * .28), e.fillRect(l + i - 9, u + i * .7, 5, i * .28));
            }
        }
    }
    let a = 20 * i - n, o = 3 * i - r;
    H(a, o, i) && (e.fillStyle = `#6d675c`, e.fillRect(a + i * .2, o + i * .15, i * 1.6, i * .28), 
    e.fillStyle = `#4d7f96`, e.fillRect(a + i * .7, o + i * .42, i * .5, i * .7), e.fillStyle = `#f4e2b4`, 
    e.font = `700 ${Math.max(11, Math.round(i * .24))}px "Noto Sans TC", sans-serif`, 
    e.textAlign = `center`, e.fillText(`水閘`, a + i, o + i * .34));
    for (let a of [ {
        x: 5,
        y: 7,
        ripe: !1
    }, {
        x: 6,
        y: 7,
        ripe: !0
    }, {
        x: 11,
        y: 6,
        ripe: !0
    }, {
        x: 12,
        y: 7,
        ripe: !1
    }, {
        x: 4,
        y: 12,
        ripe: !0
    }, {
        x: 14,
        y: 13,
        ripe: !1
    } ]) {
        if (U(t, a.x, a.y) === `r`) continue;
        let o = a.x * i - n, s = a.y * i - r;
        if (H(o, s, i)) for (let t = 0; t < 4; t++) e.strokeStyle = a.ripe ? `#d7b24a` : `#7fb04a`, 
        e.lineWidth = 2, e.beginPath(), e.moveTo(o + 8 + t * 8, s + i * .82), e.quadraticCurveTo(o + 10 + t * 8, s + i * .4, o + 8 + t * 8, s + i * (a.ripe ? .22 : .38)), 
        e.stroke(), a.ripe && (e.fillStyle = `#f0d36a`, e.beginPath(), e.ellipse(o + 8 + t * 8, s + i * .2, 4, 7, .2, 0, Math.PI * 2), 
        e.fill());
    }
}

function bd(e, t, n, r, i) {
    if (t.id !== `cave-ore`) return;
    let a = 23 * i - n, o = 22 * i - r;
    H(a, o, i) && (e.fillStyle = `#6d675c`, e.fillRect(a + i * .15, o + i * .42, i * 1.7, i * .16), 
    e.fillRect(a + i * .72, o - i * .15, i * .16, i * 1.3), e.fillStyle = `#d8c49a`, 
    e.beginPath(), e.moveTo(a + i * .55, o + i * .18), e.lineTo(a + i * 1.15, o + i * .5), 
    e.lineTo(a + i * .55, o + i * .82), e.lineTo(a - i * .05, o + i * .5), e.closePath(), 
    e.fill(), e.strokeStyle = `#5a4636`, e.lineWidth = 2, e.stroke(), e.fillStyle = `#3d2a18`, 
    e.font = `700 ${Math.max(11, Math.round(i * .22))}px "Noto Sans TC", sans-serif`, 
    e.textAlign = `center`, e.fillText(`道岔`, a + i * .55, o + i * .56));
    for (let t of [ {
        x: 23,
        y: 10
    }, {
        x: 10,
        y: 22
    } ]) {
        let a = t.x * i - n, o = t.y * i - r;
        H(a, o, i) && (e.fillStyle = `#5a4636`, e.fillRect(a + i * .08, o + i * .34, i * .84, i * .16), 
        e.fillStyle = `#c4a574`, e.fillRect(a + i * .18, o + i * .28, i * .12, i * .28), 
        e.fillRect(a + i * .7, o + i * .28, i * .12, i * .28), e.fillStyle = `#f0d48a`, 
        e.font = `700 ${Math.max(11, Math.round(i * .2))}px "Noto Sans TC", sans-serif`, 
        e.textAlign = `center`, e.fillText(`止擋`, a + i * .5, o + i * .22));
    }
    for (let a = 0; a < t.rows.length; a++) {
        let o = t.rows[a] ?? ``;
        for (let t = 0; t < o.length; t++) {
            if (o[t] !== `b`) continue;
            let s = t * i - n, c = a * i - r;
            H(s, c, i) && (e.fillStyle = `rgba(120, 210, 230, 0.35)`, e.beginPath(), e.ellipse(s + i * .5, c + i * .7, i * .28, i * .12, 0, 0, Math.PI * 2), 
            e.fill());
        }
    }
}

function xd(e, t, n, r, i, a, o) {
    md(e), bd(e, t, n, r, i); if(t.id==="bay-town"||t.id==="field-route")bantuWorld44.signage(e,n,r,i,t.id==="field-route");
}

function Sd(e, t, n) {
    return e === `bay-town` ? t >= 3 && t <= 10 && n >= 10 && n <= 14 || t >= 20 && t <= 26 && n >= 10 && n <= 14 : !1;
}

function Cd(e, t, n, r, i, a, o) {
    md(e), 
    t.id === `cave-ore` && Ed(e, n, r, i);
}

function wd(e, t, n, r, i, a, o) {
    for (let [t, a] of [ [ 16, 15 ], [ 17, 15 ], [ 19, 15 ], [ 20, 15 ], [ 21, 15 ], [ 22, 15 ], [ 16, 16 ], [ 17, 16 ], [ 19, 16 ], [ 20, 16 ], [ 21, 16 ], [ 22, 16 ] ]) {
        let o = t * i - n, s = a * i - r;
        H(o, s, i) && hd(e, o, s, i, t * 3 + a);
    }
    for (let t of [ {
        x: 25,
        y: 6
    }, {
        x: 26,
        y: 6
    }, {
        x: 26,
        y: 5
    } ]) {
        let a = t.x * i - n, o = t.y * i - r;
        H(a, o, i) && gd(e, a, o, i);
    }
    if (a && `naturalWidth` in a) {
        let o = a, s = t.rows[0]?.length ?? 32, c = t.rows.length || 18, l = o.naturalWidth / s, u = o.naturalHeight / c;
        for (let t of [ {
            x: 3.6,
            y: 10.2,
            w: 6.2,
            h: 4.8
        }, {
            x: 20.6,
            y: 10.3,
            w: 5.4,
            h: 4.7
        } ]) {
            e.save(), e.beginPath(), e.ellipse((t.x + t.w / 2) * i - n, (t.y + t.h / 2) * i - r, t.w * i * .62, t.h * i * .58, 0, 0, Math.PI * 2), 
            e.clip();
            for (let a = -1; a <= t.h; a++) for (let s = -1; s <= t.w; s++) {
                let c = (t.x + s) * i - n, d = (t.y + a) * i - r;
                e.drawImage(o, 11 * l, 12 * u, l, u, c, d, i + .5, i + .5);
            }
            e.restore();
            let a = t.w * i * 1.2, s = t.h * i * 1.2, c = t.x * i - n - (a - t.w * i) / 2, d = (t.y + t.h) * i - r - s;
            e.drawImage(o, t.x * l, t.y * u, t.w * l, t.h * u, c, d, a, s);
        }
    }
    kd(e, a, t, n, r, i);
    for (let t of [ {
        x: 3.55,
        y: 13.42,
        kind: `smith`,
        name: `鑄匠`
    }, {
        x: 20.75,
        y: 13.42,
        kind: `grocery`,
        name: `雜貨`
    } ]) {
        let a = t.x * i - n, o = t.y * i - r;
        e.fillStyle = `#2a1c10`, e.fillRect(a, o, i * 1.7, i * .52), e.strokeStyle = `#f3d48a`, 
        e.lineWidth = 2, e.strokeRect(a, o, i * 1.7, i * .52), e.fillStyle = `#fff6d8`, 
        e.font = `700 ${Math.max(13, Math.round(i * .32))}px "Noto Sans TC", sans-serif`, 
        e.textAlign = `left`, e.textBaseline = `middle`, e.fillText(t.kind === `smith` ? `錘砧　鑄匠` : `果籃　雜貨`, a + 8, o + i * .28);
    }
    _d(e, 18.15 * i - n, 14.55 * i - r, i * 1.55, [ `東・田埂路`, `北・鎮心` ]), Ad(e, n, r, i);
}

function Td(e, t, n, r, i) {
    for (let a = 0; a < t.rows.length; a++) {
        let o = t.rows[a] ?? ``;
        for (let s = 0; s < o.length; s++) {
            if (o[s] !== `r` && o[s] !== `g`) continue;
            let c = s * i - n, l = a * i - r;
            if (!H(c, l, i)) continue;
            let u = U(t, s - 1, a) !== o[s] || U(t, s + 1, a) !== o[s] || U(t, s, a - 1) !== o[s] || U(t, s, a + 1) !== o[s];
            for (let t = 0; t < 6; t++) {
                let n = (s * 9 + a * 4 + t * 3) % 8 / 8, r = u ? .34 + (s * 3 + t) % 5 * .07 : .58;
                e.strokeStyle = t % 2 ? `#355f2c` : `#4f7d38`, e.lineWidth = 2.2, e.beginPath(), 
                e.moveTo(c + i * (.1 + n * .78), l + i * .9), e.quadraticCurveTo(c + i * (.14 + n * .74), l + i * .55, c + i * (.12 + n * .76), l + i * (.9 - r)), 
                e.stroke();
            }
            if (u) {
                e.strokeStyle = `rgba(62, 104, 46, 0.7)`, e.lineWidth = 2;
                for (let t = 0; t < 3; t++) {
                    let n = (s + a + t) % 3 * i * .08;
                    e.beginPath(), e.moveTo(c + i * (.2 + t * .28), l + i * .92), e.lineTo(c + i * (.16 + t * .3), l - n), 
                    e.stroke();
                }
            }
        }
    }
    for (let a of [ {
        x: 5,
        y: 7,
        ripe: !1
    }, {
        x: 6,
        y: 7,
        ripe: !0
    }, {
        x: 11,
        y: 6,
        ripe: !0
    }, {
        x: 12,
        y: 7,
        ripe: !1
    }, {
        x: 4,
        y: 12,
        ripe: !0
    }, {
        x: 14,
        y: 13,
        ripe: !1
    } ]) {
        if (U(t, a.x, a.y) === `r`) continue;
        let o = a.x * i - n, s = a.y * i - r;
        if (H(o, s, i)) {
            e.fillStyle = `rgba(92, 122, 58, 0.35)`, e.fillRect(o + 2, s + i * .55, i - 4, i * .38);
            for (let t = 0; t < 5; t++) e.strokeStyle = a.ripe ? `#c9a03a` : `#6fa344`, e.lineWidth = 2.4, 
            e.beginPath(), e.moveTo(o + 6 + t * 7, s + i * .9), e.quadraticCurveTo(o + 8 + t * 7, s + i * .45, o + 6 + t * 7, s + i * (a.ripe ? .12 : .28)), 
            e.stroke(), a.ripe && (e.fillStyle = `#f0d36a`, e.beginPath(), e.ellipse(o + 6 + t * 7, s + i * .12, 4.5, 8, .15, 0, Math.PI * 2), 
            e.fill());
        }
    }
    for (let t of [ {
        x: 24,
        y: 11
    }, {
        x: 24,
        y: 12
    }, {
        x: 25,
        y: 12
    } ]) {
        let a = t.x * i - n, o = t.y * i - r;
        if (H(a, o, i)) for (let t = 0; t < 4; t++) e.strokeStyle = t % 2 ? `rgba(86, 128, 62, 0.7)` : `rgba(118, 150, 78, 0.62)`, 
        e.lineWidth = 1.6, e.beginPath(), e.moveTo(a + i * (.22 + t * .16), o + i * .82), 
        e.quadraticCurveTo(a + i * (.26 + t * .16), o + i * .62, a + i * (.2 + t * .16), o + i * .5), 
        e.stroke();
    }
    _d(e, 18.05 * i - n, 6.15 * i - r, i * 1.55, [ `北・晨露鎮`, `東・礦洞` ]), jd(e, t, n, r, i);
}

function Ed(e, t, n, r) {
    Md(e, t, n, r);
    for (let i of [ {
        x: 23,
        y: 10
    }, {
        x: 10,
        y: 22
    } ]) {
        let a = i.x * r - t, o = i.y * r - n;
        H(a, o, r) && (e.fillStyle = `#2a1c10`, e.fillRect(a + r * .02, o - r * .08, r * .96, r * .32), 
        e.fillStyle = `#ffe7a8`, e.font = `700 ${Math.max(12, Math.round(r * .26))}px "Noto Sans TC", sans-serif`, 
        e.textAlign = `center`, e.fillText(`止擋`, a + r * .5, o + r * .14));
    }
}

function Dd(e, t, n) {
    if (e.id !== `cave-ore`) return ``;
    for (let r = -4; r <= 4; r++) for (let i = -4; i <= 4; i++) if (!(Math.abs(i) + Math.abs(r) > 4) && U(e, t + i, n + r) === `b`) return `可採礦脈　靠近後可採`;
    return ``;
}

function Od(e, t, n) {
    return e.id === `cave-ore` ? U(e, Math.round(t), Math.round(n)) === `f` ? `遇敵區　棲地：礦洞岩縫` : `安全區　此處不會遇敵` : ``;
}

function kd(e, t, n, r, i, a) {
    if (!t || !(`naturalWidth` in t)) return;
    let o = t, s = n.rows[0]?.length ?? 32, c = n.rows.length || 18, l = o.naturalWidth / s, u = o.naturalHeight / c;
    for (let t of [ {
        x: 6,
        y: 15
    }, {
        x: 7,
        y: 15
    }, {
        x: 23,
        y: 15
    }, {
        x: 24,
        y: 15
    } ]) {
        let n = t.x * a - r, s = t.y * a - i;
        e.drawImage(o, 16 * l, 15 * u, l, u, n, s - a * .18, a + .5, a * .72);
    }
}

function Ad(e, t, n, r) {
    let i = 12 * r - t, a = 12 * r - n;
    H(i, a, r) && (e.fillStyle = `#8a5a32`, e.fillRect(i + r * .12, a + r * .48, r * .76, r * .12), 
    e.fillRect(i + r * .18, a + r * .6, r * .08, r * .22), e.fillRect(i + r * .74, a + r * .6, r * .08, r * .22));
    let o = 19 * r - t, s = 12 * r - n;
    H(o, s, r) && (e.fillStyle = `#8d8474`, e.beginPath(), e.ellipse(o + r * .5, s + r * .62, r * .28, r * .16, 0, 0, Math.PI * 2), 
    e.fill(), e.fillStyle = `#4d7f96`, e.beginPath(), e.ellipse(o + r * .5, s + r * .58, r * .16, r * .08, 0, 0, Math.PI * 2), 
    e.fill());
    let c = 3.2 * r - t, l = 12.4 * r - n;
    H(c, l, r) && (e.fillStyle = `#6b4226`, e.fillRect(c, l + r * .42, r * .7, r * .12), 
    e.fillStyle = `#8a8474`, e.fillRect(c + r * .08, l + r * .28, r * .18, r * .14), 
    e.strokeStyle = `#c4a574`, e.beginPath(), e.moveTo(c + r * .42, l + r * .18), e.lineTo(c + r * .42, l + r * .52), 
    e.stroke());
    let u = 25.1 * r - t, d = 12.6 * r - n;
    H(u, d, r) && (e.fillStyle = `#c4a06a`, e.fillRect(u, d + r * .4, r * .42, r * .28), 
    e.fillStyle = `#e07050`, e.beginPath(), e.arc(u + r * .12, d + r * .38, 3, 0, Math.PI * 2), 
    e.arc(u + r * .26, d + r * .36, 3, 0, Math.PI * 2), e.fill(), e.fillStyle = `#3d2a18`, 
    e.font = `700 ${Math.max(10, Math.round(r * .18))}px "Noto Sans TC", sans-serif`, 
    e.textAlign = `left`, e.fillText(`鮮果`, u, d + r * .28));
    let f = 13.6 * r - t, p = 9.4 * r - n;
    H(f, p, r) && (e.fillStyle = `#6b4226`, e.fillRect(f + r * .42, p + r * .42, r * .08, r * .4), 
    e.fillStyle = `#f4e2b4`, e.fillRect(f + r * .12, p + r * .12, r * .7, r * .32), 
    e.fillStyle = `#3d2a18`, e.font = `700 ${Math.max(10, Math.round(r * .16))}px "Noto Sans TC", sans-serif`, 
    e.textAlign = `center`, e.fillText(`委託`, f + r * .47, p + r * .3));
    let m = 14.15 * r - t, h = 10.55 * r - n;
    H(m, h, r) && (e.fillStyle = `#8a5a32`, e.fillRect(m + r * .28, h + r * .42, r * .36, r * .28), 
    e.strokeStyle = `#5a3820`, e.strokeRect(m + r * .34, h + r * .32, r * .24, r * .12));
    for (let i of [ {
        x: 6.2,
        y: 14.7
    }, {
        x: 23.2,
        y: 14.7
    } ]) {
        let a = i.x * r - t, o = i.y * r - n;
        e.fillStyle = `rgba(90, 70, 42, 0.28)`, e.fillRect(a, o + r * .42, r * .7, r * .1), 
        e.fillStyle = `#d8c49a`, e.fillRect(a + r * .08, o + r * .28, r * .54, r * .12);
    }
}

function jd(e, t, n, r, i) {
    let a = 3 * i - n, o = 4 * i - r;
    H(a, o, i) && (e.fillStyle = `#8a5a32`, e.fillRect(a + i * .1, o + i * .42, i * .8, i * .4), 
    e.fillStyle = `#c46a4a`, e.beginPath(), e.moveTo(a, o + i * .46), e.lineTo(a + i * .5, o + i * .12), 
    e.lineTo(a + i, o + i * .46), e.closePath(), e.fill());
    let s = 13 * i - n, c = 6 * i - r;
    H(s, c, i) && (e.strokeStyle = `#6b4226`, e.lineWidth = 2, e.strokeRect(s + i * .18, c + i * .42, i * .5, i * .22), 
    e.beginPath(), e.arc(s + i * .28, c + i * .7, i * .08, 0, Math.PI * 2), e.arc(s + i * .58, c + i * .7, i * .08, 0, Math.PI * 2), 
    e.stroke());
    for (let a = 0; a < t.rows.length; a++) {
        let o = t.rows[a] ?? ``;
        for (let s = 0; s < o.length; s++) {
            if (o[s] !== `~` || U(t, s - 1, a) === `~` && U(t, s + 1, a) === `~`) continue;
            let c = s * i - n, l = a * i - r;
            H(c, l, i) && (e.strokeStyle = `rgba(78, 118, 58, 0.7)`, e.lineWidth = 1.6, e.beginPath(), 
            e.moveTo(c + i * .18, l + i * .86), e.quadraticCurveTo(c + i * .22, l + i * .4, c + i * .16, l + i * .22), 
            e.stroke());
        }
    }
    e.strokeStyle = `rgba(120, 92, 54, 0.32)`, e.lineWidth = 2;
    for (let t of [ 8, 9 ]) {
        let a = t * i - r;
        e.beginPath(), e.moveTo(4 * i - n, a + i * .42), e.lineTo(15 * i - n, a + i * .48), 
        e.stroke();
    }
    let l = 25 * i - n, u = 11 * i - r;
    H(l, u, i) && (e.strokeStyle = `rgba(90, 70, 42, 0.4)`, e.beginPath(), e.moveTo(l, u + i * .7), 
    e.lineTo(l + i * 1.4, u + i * .78), e.stroke(), e.strokeStyle = `#6b4226`, e.strokeRect(l + i * 1.5, u + i * .42, i * .36, i * .28));
    let d = 28 * i - n, f = 13 * i - r;
    if (H(d, f, i)) {
        e.fillStyle = `rgba(120, 96, 64, 0.28)`;
        for (let t = 0; t < 4; t++) e.fillRect(d + t * 6, f + i * .55 + t % 2 * 3, 4, 3);
    }
}

function Md(e, t, n, r) {
    for (let i of [ {
        x: 16,
        y: 21
    }, {
        x: 30,
        y: 21
    }, {
        x: 22,
        y: 18
    } ]) {
        let a = i.x * r - t, o = i.y * r - n;
        H(a, o, r) && (e.fillStyle = `rgba(62, 110, 72, 0.35)`, e.beginPath(), e.ellipse(a + r * .4, o + r * .7, r * .22, r * .1, .2, 0, Math.PI * 2), 
        e.fill());
    }
    for (let i of [ {
        x: 19,
        y: 20,
        s: .22
    }, {
        x: 20,
        y: 20,
        s: .16
    }, {
        x: 31,
        y: 24,
        s: .26
    } ]) {
        let a = i.x * r - t, o = i.y * r - n;
        H(a, o, r) && (e.fillStyle = `rgba(140, 220, 230, 0.55)`, e.beginPath(), e.moveTo(a + r * .5, o + r * (.5 - i.s)), 
        e.lineTo(a + r * (.5 + i.s), o + r * .55), e.lineTo(a + r * .5, o + r * (.55 + i.s * .4)), 
        e.lineTo(a + r * (.5 - i.s), o + r * .55), e.closePath(), e.fill());
    }
    let i = 23 * r - t, a = 18 * r - n;
    if (H(i, a, r)) {
        let t = e.createRadialGradient(i + r * .5, a + r * .4, 2, i + r * .5, a + r * .4, r * .7);
        t.addColorStop(0, `rgba(255, 214, 140, 0.28)`), t.addColorStop(1, `rgba(255, 214, 140, 0)`), 
        e.fillStyle = t, e.fillRect(i - r * .2, a - r * .2, r * 1.4, r * 1.2);
    }
    let o = 22 * r - t, s = 7 * r - n;
    H(o, s, r) && (e.fillStyle = `rgba(70, 62, 52, 0.35)`, e.fillRect(o, s + r * .7, r * 2.2, r * .18), 
    e.fillStyle = `#c45a4a`, e.fillRect(o + r * .2, s + r * .18, r * .08, r * .5), e.fillStyle = `#f0d48a`, 
    e.font = `700 ${Math.max(11, Math.round(r * .22))}px "Noto Sans TC", sans-serif`, 
    e.textAlign = `left`, e.fillText(`試煉`, o + r * .36, s + r * .36));
    let c = 18 * r - t, l = 24 * r - n;
    H(c, l, r) && (e.strokeStyle = `#8a8474`, e.beginPath(), e.moveTo(c + r * .2, l + r * .7), 
    e.lineTo(c + r * .42, l + r * .32), e.stroke(), e.fillStyle = `#6b4226`, e.fillRect(c + r * .55, l + r * .48, r * .28, r * .2));
    let u = 23 * r - t, d = 28 * r - n;
    H(u, d, r) && (e.fillStyle = `#2a1c10`, e.fillRect(u, d, r * 1.3, r * .32), e.fillStyle = `#ffe7a8`, 
    e.font = `700 ${Math.max(11, Math.round(r * .2))}px "Noto Sans TC", sans-serif`, 
    e.textAlign = `center`, e.fillText(`深處危險`, u + r * .65, d + r * .2));
}

function Nd(e) {
    return Math.max(0, Math.round(e));
}

function Pd(e, t, n, r) {
    let i = Math.max(0, Nd(t) - Nd(n));
    return `${e}生命 ${Nd(t)}→${Nd(n)}，${r}實扣 ${i}`;
}

function Fd(e) {
    return e.youPriority === e.foePriority ? e.youSpeed === e.foeSpeed ? `先後手：速度相同，順序不確定` : e.youSpeed > e.foeSpeed ? `先後手：我方先行動` : `先後手：對方先行動` : e.youPriority > e.foePriority ? `先後手：我方先行動（招式優先）` : `先後手：對方先行動（招式優先）`;
}

function Id(e) {
    return e >= 2 ? {
        icon: `▲`,
        text: `效果拔群`,
        tone: `strong`
    } : e > 1.05 ? {
        icon: `▲`,
        text: `有效`,
        tone: `good`
    } : e === 0 ? {
        icon: `×`,
        text: `沒有效果`,
        tone: `none`
    } : e < .95 ? {
        icon: `▼`,
        text: `效果微弱`,
        tone: `weak`
    } : {
        icon: `●`,
        text: `一般`,
        tone: `plain`
    };
}

var Ld = `cave-ore`, Rd = `礦洞`;

function zd(e) {
    return e === `cave-ore` || e === `礦洞` || e === `大礦洞` ? Ld : e;
}

function Bd() {
    return `礦洞是整座洞穴。北側晶洞由洞監看守，守望試煉是洞監的挑戰，不是另一張地圖。`;
}

function Vd(e) {
    return e <= 9 ? `晶洞` : `礦洞`;
}

function Hd(e) {
    return {
        topDex: !1,
        topPhone: !1,
        hotbarDex: e,
        phoneFab: !1
    };
}

function Ud(e, t) {
    return t || e === `opening` || e === `guide` || e === `talk`;
}

function Wd(e, t, n) {
    return e === `world` && !Ud(e, t) && n.length > 0;
}

function Gd(e, t, n) {
    return n ? e : `<span class="key">${t}</span>${e}`;
}

var Kd = `bantu:fx`, qd = `標準特效`, Jd = `減少特效`;

function Yd(e) {
    return e !== Jd;
}

function Xd(e = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        let t = e?.getItem(Kd);
        if (t === `減少特效` || t === `省電模式`) return Jd;
        if (t === `標準特效`) return t;
    } catch {}
    return qd;
}

function Zd(e, t = (typeof localStorage > `u` ? null : localStorage)) {
    try {
        t?.setItem(Kd, e);
    } catch {}
}

var Qd = {
    up: [ 0, -1 ],
    down: [ 0, 1 ],
    left: [ -1, 0 ],
    right: [ 1, 0 ]
};

function $d(e, t, n) {
    let [r, i] = Qd[n];
    return {
        x: e - r,
        y: t - i
    };
}

function ef(e) {
    return {
        ...e,
        fromX: e.x,
        fromY: e.y
    };
}

function tf(e, t) {
    let n = Math.max(0, Math.min(1, t));
    return {
        x: e.fromX + (e.x - e.fromX) * n,
        y: e.fromY + (e.y - e.fromY) * n
    };
}

function nf(e, t, n, r, i) {
    return r === t && i === n ? !1 : e.open(r, i);
}

function rf(e, t, n, r) {
    let i = $d(e, t, n);
    if (nf(r, e, t, i.x, i.y)) return i;
    let a = [ n, `down`, `left`, `right`, `up` ];
    for (let n = 1; n <= 6; n++) {
        let i = [];
        for (let o = t - n; o <= t + n; o++) for (let s = e - n; s <= e + n; s++) {
            if (Math.abs(s - e) + Math.abs(o - t) !== n || !nf(r, e, t, s, o)) continue;
            let c = a.findIndex(n => {
                let r = $d(e, t, n);
                return r.x === s && r.y === o;
            });
            i.push({
                x: s,
                y: o,
                rank: c < 0 ? 20 + n : c
            });
        }
        if (i.sort((e, t) => e.rank - t.rank || e.y - t.y || e.x - t.x), i[0]) return {
            x: i[0].x,
            y: i[0].y
        };
    }
    for (let n = 1; n <= 8; n++) for (let i = t - n; i <= t + n; i++) for (let a = e - n; a <= e + n; a++) if (Math.abs(a - e) + Math.abs(i - t) === n && nf(r, e, t, a, i)) return {
        x: a,
        y: i
    };
    return {
        x: e,
        y: t + 1
    };
}

function af(e, t, n, r) {
    let i = rf(e, t, n, r); if(i.x===e && i.y===t-1 && r?.open){ const side=[e-1,e+1].find(px=>r.open(px,t)); if(side!==undefined)i={x:side,y:t}; }
    return {
        x: i.x,
        y: i.y,
        fromX: i.x,
        fromY: i.y,
        dir: n
    };
}

function of(e, t, n, r, i, a) {
    let o = nf(a, r, i, t, n) ? {
        x: t,
        y: n
    } : rf(r, i, e.dir, a);
    if (e.x === o.x && e.y === o.y) return {
        ...e,
        fromX: e.x,
        fromY: e.y
    };
    let s = o.x > e.x ? `right` : o.x < e.x ? `left` : o.y > e.y ? `down` : o.y < e.y ? `up` : e.dir;
    return {
        fromX: e.x,
        fromY: e.y,
        x: o.x,
        y: o.y,
        dir: s
    };
}

function sf(e, t, n, r, i) {
    return nf(i, e, t, Math.round(n), Math.round(r));
}

function cf(e, t, n, r = 32) {
    let i = e[e.length - 1];
    if (i && i.x === t && i.y === n) return e;
    let a = [ ...e, {
        x: t,
        y: n
    } ];
    return a.length > r ? a.slice(a.length - r) : a;
}

function lf(e, t, n, r) {
    return Math.abs(e - n) + Math.abs(t - r) === 1;
}

function uf(e, t, n, r, i) {
    let a = t.filter(e => e.x !== n || e.y !== r), o = a[a.length - 1];
    if (!o) return of(e, n, r, n, r, i);
    if (e.x === o.x && e.y === o.y) return {
        ...e,
        fromX: e.x,
        fromY: e.y
    };
    if (lf(e.x, e.y, o.x, o.y) && i.open(o.x, o.y) && (o.x !== n || o.y !== r)) return of(e, o.x, o.y, n, r, i);
    let s = a.find(t => lf(e.x, e.y, t.x, t.y) && i.open(t.x, t.y) && (t.x !== n || t.y !== r));
    if (s) return of(e, s.x, s.y, n, r, i);
    let c = [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ] ], l = null;
    for (let [t, a] of c) {
        let s = e.x + t, c = e.y + a;
        if (!i.open(s, c) || s === n && c === r) continue;
        let u = Math.abs(s - o.x) + Math.abs(c - o.y);
        (!l || u < l.d) && (l = {
            x: s,
            y: c,
            d: u
        });
    }
    return l && l.d < Math.abs(e.x - o.x) + Math.abs(e.y - o.y) ? of(e, l.x, l.y, n, r, i) : {
        ...e,
        fromX: e.x,
        fromY: e.y
    };
}

function df(e, t = 180) {
    if (e <= 0 || e >= t) return 0;
    let n = e / t;
    return Math.sin(n * Math.PI) * 1.6 * (1 - n);
}

function ff(e, t = 140) {
    if (e <= 0) return 0;
    if (e >= t) return 1;
    let n = e / t;
    return n * n * (3 - 2 * n);
}

function pf(e, t) {
    let n = 1 - Math.max(0, Math.min(1, t));
    return e === `left` ? n * .08 : e === `right` ? -n * .08 : 0;
}

var mf = [ `尋寶`, `採集`, `偵查附近萌伴` ];

function hf(e, t) {
    return e === `尋寶` ? t.tile === `g` || t.tile === `.` || t.tile === `f` ? `尋寶有了回音：草叢邊好像藏著亮晶晶的小東西。` : t.tile === `~` || t.tile === `W` ? `尋寶有了回音：水邊反光處可能有遺落物。` : `尋寶結束：這附近暫時沒有明顯寶物。` : e === `採集` ? t.tile === `g` || t.tile === `.` || t.tile === `,` || t.tile === `f` ? `採集完成：摘到一把新鮮野草，可以之後再用。` : `採集結束：腳下沒有適合採的東西。` : t.nearby.length ? `偵查完成：附近可能出現` + t.nearby.slice(0, 3).join(`、`) + `。` : `偵查結束：` + t.regionName + `附近暫時沒有野生萌伴的蹤跡。`;
}

function gf(e, t, n) {
    let r = new Set(t?.seen ?? []), i = new Set(t?.caught ?? []), a = new Map;
    for (let t of e.encounters) for (let e of t.table) {
        let t = a.get(e.speciesId), o = n.speciesById.get(e.speciesId)?.name ?? `萌伴`;
        t ? (t.min = Math.min(t.min, e.min), t.max = Math.max(t.max, e.max)) : a.set(e.speciesId, {
            speciesId: e.speciesId,
            name: o,
            min: e.min,
            max: e.max,
            seen: r.has(e.speciesId),
            caught: i.has(e.speciesId)
        });
    }
    return [ ...a.values() ];
}

function _f(e) {
    return e.length ? `當區棲地等級 ${Math.min(...e.map(e => e.min))} 至 ${Math.max(...e.map(e => e.max))}。` : `這一區沒有野生萌伴的棲地紀錄。`;
}

function vf(e) {
    return e.caught ? `已收服` : e.seen ? `已見過未收服` : `尚未遇見`;
}

function yf(e, t) {
    if (!t) return `尋寶停止：附近沒有走得到的目標。`;
    let n = t.x - e.x, r = t.y - e.y;
    return n === 0 && r === 0 ? `尋寶有了回音：亮晶晶的小東西就在腳邊。` : `尋寶指向${Math.abs(n) > Math.abs(r) ? n < 0 ? `西方` : `東方` : r < 0 ? `北方` : `南方`}，沿安全路徑大約 ${Math.abs(n) + Math.abs(r)} 步。`;
}

function bf(e) {
    return e === 18 ? `麥麥鼠把巢絲叼了回來。` : e === 1 ? `同行的鳥伴把巢絲銜了回來。` : e === 11 ? `大竹節蟲把巢絲搬了回來。` : `夥伴把採到的巢絲帶了回來。`;
}

function xf(e, t, n) {
    return `${e}:${t},${n}`;
}

function Sf(e, t, n) {
    return t === `cave-ore` && (n === `b` || n === `,`) ? e === 18 ? `麥麥鼠在礦石邊嗅了嗅，耳朵轉了一圈。` : e === 11 ? `大竹節蟲的觸角朝礦脈輕輕點了點。` : `夥伴看了看洞壁上的礦石。` : n === `~` || n === `W` ? e === 1 ? `同行的鳥伴在水岸拍了拍翅膀，又跳回你身邊。` : e === 18 ? `麥麥鼠在水邊停步，尾巴輕輕擺了一下。` : `夥伴在水岸邊停了一停。` : t === `field-route` && (n === `r` || n === `g`) ? `夥伴鑽進草邊看了一眼，又回到路上。` : ``;
}

function Cf(e) {
    return e >= 60 ? `靠肩` : e >= 30 ? `蹭手` : ``;
}

function wf(e, t, n) {
    let r = e.journey?.metAt?.[t], i = e.journey?.marks ?? [], a = r ? `相遇地：${r}` : `舊檔沒有相遇地紀錄`, o = i.length ? `旅程里程碑：${i.join(`、`)}` : `還沒有寫下旅程里程碑`;
    return [ `${n}的共同旅程`, a, o ];
}

function Tf(e, t, n) {
    e.journey ??= {
        metAt: {},
        marks: []
    }, e.journey.metAt ??= {}, e.journey.marks ??= [], e.journey.metAt[t] || (e.journey.metAt[t] = n);
}

function Ef(e, t) {
    e.journey ??= {
        metAt: {},
        marks: []
    }, e.journey.marks ??= [], e.journey.marks.includes(t) || e.journey.marks.push(t);
}

function Df(e, t, n) {
    e.regionSeen ??= {};
    let r = e.regionSeen[t] ?? [];
    r.includes(n) || r.push(n), e.regionSeen[t] = r;
}

function Of(e) {
    let t = [ `found_side_bloom`, `read_cave_sign`, `visited:bay-town`, `visited:field-route`, `visited:cave-ore` ];
    return {
        done: t.filter(t => e.flags.includes(t)).length,
        total: t.length
    };
}

function kf(e, t) {
    let n = e.regionSeen ?? {}, r = Object.keys(n);
    return r.length ? r.map(e => {
        let r = (n[e] ?? []).map(e => t.speciesById.get(e)?.name ?? `萌伴`);
        return `${e === `bay-town` ? `晨露鎮` : e === `field-route` ? `田埂路` : e === `cave-ore` ? `礦洞` : `旅途`}：${r.join(`、`) || `尚無`}`;
    }) : [ `地區發現簿還是空白，遇見野生萌伴後會按區記下。` ];
}

function Af(e) {
    return e === `forest-path` ? `翠嶺森林還鎖著。林霧後的路要等後續旅程才會打開，這裡不提供導航。` : e === `lantern-town` ? `鼓鳴夜市還鎖著。燈火只在遠方，這裡不提供導航。` : `這一區尚未開放，不能導航過去。`;
}

function jf(e, t = ``) {
    return e === 18 ? `walk` : e === 1 ? `hop` : e === 11 ? `legs` : t === `winged` || t === `mist` ? `fly` : t === `plant` ? `legs` : `walk`;
}

function Mf(e, t, n, r) {
    let i = Math.sin(n * Math.PI * 2), a = Math.abs(i);
    if (!t) return e === `fly` || e === `hop` ? {
        x: 0,
        y: Math.sin(r / 420) * 2.4,
        shadow: .86
    } : {
        x: 0,
        y: 0,
        shadow: 1
    };
    if (e === `hop`) return {
        x: i * 1.4,
        y: -a * 9,
        shadow: 1 - a * .3
    };
    if (e === `fly`) return {
        x: i * 1.2,
        y: -6 - a * 3,
        shadow: .72
    };
    if (e === `legs`) {
        let e = Math.sin(n * Math.PI * 4);
        return {
            x: e * 2.2,
            y: -Math.abs(e) * 1.6,
            shadow: 1
        };
    }
    return {
        x: i * 2.2,
        y: -a * 2.4,
        shadow: 1 - a * .06
    };
}

function Nf(e, t, n = !1, r = `空白鍵`) {
    return t ? `點擊互動` : n ? `按` + r + `・查看` : e === `育幼師` ? `按` + r + `・補血` : e === `鑄匠` ? `按` + r + `・鑄造` : e === `雜貨` ? `按` + r + `・補給` : e === `新手嚮導・米穗` || e === `米穗` ? `按` + r + `・導覽` : `按` + r + `・對話`;
}

function Pf(e, t, n, r, i) {
    if (Math.abs(n - Math.round(e)) + Math.abs(r - Math.round(t)) <= 1 || Math.max(Math.abs(n - Math.round(e)), Math.abs(r - Math.round(t))) <= 1) return !0;
    let a = Math.round(e) + (i === `right` ? 1 : i === `left` ? -1 : 0), o = Math.round(t) + (i === `down` ? 1 : i === `up` ? -1 : 0);
    return a === n && o === r;
}

var Ff = {
    up: [ 0, -1 ],
    down: [ 0, 1 ],
    left: [ -1, 0 ],
    right: [ 1, 0 ]
};

function If(e, t, n) {
    return e.rows[n]?.[t] ?? `#`;
}

function Lf(e, t, n, r) {
    return t < 0 || n < 0 || n >= e.rows.length || t >= (e.rows[0]?.length ?? 0) || !fa(If(e, t, n), e.kind, void 0, r);
}

function Rf(e, t, n, r) {
    return Math.max(Math.abs(e - n), Math.abs(t - r));
}

function zf(e, t, n, r, i, a) {
    let o = Math.round(t), s = Math.round(n);
    if (Rf(o, s, r, i) > 1 || o === r && s === i) return !1;
    if (o === r || s === i) return !0;
    let c = Lf(e, r, s, a), l = Lf(e, o, i, a);
    return !(c && l);
}

function Bf(e, t, n, r, i) {
    let [a, o] = Ff[i], s = n - e, c = r - t;
    return s === a && c === o ? 0 : s * a + c * o > 0 ? 1 : 2;
}

function Vf(e, t, n, r, i) {
    let a = Math.round(t), o = Math.round(n);
    return e.npcs.filter(t => zf(e, a, o, t.x, t.y, i)).map(e => ({
        npc: e,
        face: Bf(a, o, e.x, e.y, r),
        dist: Math.abs(e.x - a) + Math.abs(e.y - o)
    })).sort((e, t) => e.face - t.face || e.dist - t.dist || e.npc.y - t.npc.y || e.npc.x - t.npc.x)[0]?.npc ?? null;
}

function Hf(e) {
    return e.id === `mishu` ? `guide` : e.id === `nanny` || e.heal ? `heal` : e.id === `smith` || e.forge ? `forge` : e.id === `shopkeep` || e.shop ? `shop` : `talk`;
}

function Uf(e) {
    return e === `guide` ? `導覽` : e === `heal` ? `補血` : e === `forge` ? `鑄造` : e === `shop` ? `補給` : `對話`;
}

function Wf(e, t, n = `空白鍵`) {
    if (e.kind === `sign`) return t ? `點擊查看` : `按` + n + `・查看`;
    if (e.kind === `exit`) return t ? `點擊前往` : `按` + n + `・前往`;
    let r = Uf(Hf(e.npc));
    return t ? `點擊・` + r : `按` + n + `・` + r;
}

function Gf(e, t, n, r, i) {
    let a = t + (r === `right` ? 1 : r === `left` ? -1 : 0), o = n + (r === `down` ? 1 : r === `up` ? -1 : 0), s = e.npcs.find(e => e.x === a && e.y === o);
    if (s && (!i || zf(e, t, n, s.x, s.y, i))) return {
        kind: `npc`,
        npc: s
    };
    if (i) {
        let a = Vf(e, t, n, r, i);
        if (a) return {
            kind: `npc`,
            npc: a
        };
    }
    let c = e.npcs.find(a => Pf(t, n, a.x, a.y, r) && (!i || zf(e, t, n, a.x, a.y, i)));
    if (c) return {
        kind: `npc`,
        npc: c
    };
    let l = e.signs.find(e => e.x === a && e.y === o);
    if (l) return {
        kind: `sign`,
        sign: l
    };
    let u = e.signs.find(e => Pf(t, n, e.x, e.y, r) || e.x === t && e.y === n);
    if (u) return {
        kind: `sign`,
        sign: u
    };
    let d = e.exits.find(e => e.x === t && e.y === n) ?? e.exits.find(e => e.x === a && e.y === o);
    return d ? {
        kind: `exit`,
        exit: d
    } : null;
}

var Kf = class {
    w;
    h;
    buf;
    constructor(e, t) {
        this.w = e, this.h = t, this.buf = new Uint8ClampedArray(e * t * 4);
    }
    px(e, t, n) {
        let r = e | 0, i = t | 0;
        if (r < 0 || i < 0 || r >= this.w || i >= this.h) return;
        let a = parseInt(n.slice(1), 16), o = (i * this.w + r) * 4;
        this.buf[o] = a >> 16 & 255, this.buf[o + 1] = a >> 8 & 255, this.buf[o + 2] = a & 255, 
        this.buf[o + 3] = 255;
    }
    ellipse(e, t, n, r, i, a = `#1b1a2e`) {
        for (let o = -r - 1; o <= r + 1; o++) for (let s = -n - 1; s <= n + 1; s++) {
            let c = s * s / ((n + .6) * (n + .6)) + o * o / ((r + .6) * (r + .6)), l = s * s / (n * n) + o * o / (r * r);
            c <= 1 && l > 1 ? this.px(e + s, t + o, a) : l <= 1 && this.px(e + s, t + o, i);
        }
    }
    rect(e, t, n, r, i) {
        for (let a = 0; a < r; a++) for (let r = 0; r < n; r++) this.px(e + r, t + a, i);
    }
    opaque() {
        let e = 0;
        for (let t = 3; t < this.buf.length; t += 4) this.buf[t] && e++;
        return e;
    }
}, qf = `#1b1a2e`;

function W(e, t) {
    return e.gear?.includes(t) ?? !1;
}

function G(e, t, n, r) {
    let i = r.eye === `big` || r.eye === `joy`;
    e.rect(t, n, i ? 4 : 3, i ? 4 : 3, `#f7f4ef`), e.rect(t + 1, n + 1, 2, 2, qf), r.eye === `sleepy` && e.rect(t, n, i ? 4 : 3, 2, r.main), 
    r.eye === `angry` && e.rect(t, n - 1, 4, 1, qf), e.px(t + 2, n + 1, `#f7f4ef`);
}

function Jf(e, t) {
    let n = t.stage;
    e.ellipse(24, 40, 10, 3, `#00000033`), W(t, `cape`) && e.ellipse(22, 30, 16, 14, t.sub), 
    e.ellipse(16, 34, 8, 6, t.sub), e.ellipse(28, 32, 12 + n, 11, t.main), e.ellipse(28, 34, 7, 7, t.belly ?? `#f4efe4`), 
    (W(t, `vest`) || W(t, `coat`) || W(t, `tie`)) && (e.ellipse(28, 34, 6, 6, t.accent), 
    e.rect(27, 30, 3, 8, t.accent2 ?? `#c83c3c`)), e.ellipse(30, 16, 10, 9, t.main), 
    e.ellipse(40, 18, 5, 2, `#f0a04a`), G(e, 32, 14, t), e.rect(22, 40, 3, 3, `#f0a04a`), 
    e.rect(32, 40, 3, 3, `#f0a04a`);
    for (let [n, r] of [ [ -2, -8 ], [ 2, -10 ], [ 6, -8 ] ]) e.rect(28 + n, 10 + r, 2, 4, t.main);
    if (W(t, `sunglasses`) || W(t, `sunglasses_on`)) {
        let n = W(t, `sunglasses_on`) ? 13 : 6;
        e.rect(30, n, 10, 3, qf), e.rect(31, n, 3, 2, `#4a5568`), e.rect(36, n, 3, 2, `#4a5568`);
    }
    W(t, `crown`) && e.rect(26, 4, 10, 3, t.accent);
}

function Yf(e, t) {
    e.ellipse(24, 42, 10, 3, `#00000033`), e.ellipse(12, 14, 4, 6, t.main), e.ellipse(34, 14, 4, 6, t.main), 
    e.ellipse(12, 16, 2, 3, `#f2b6b0`), e.ellipse(34, 16, 2, 3, `#f2b6b0`), e.ellipse(24, 20, 12, 11, t.main), 
    e.ellipse(24, 24, 7, 6, t.sub), e.ellipse(24, 36, 11, 8, t.main), (W(t, `shirt`) || W(t, `jacket`) || W(t, `suit`)) && (e.rect(16, 30, 16, 10, t.accent), 
    e.rect(22, 30, 4, 8, t.accent2 ?? `#243044`)), G(e, 18, 18, t), G(e, 26, 18, t), 
    W(t, `glasses`) && (e.rect(16, 18, 8, 1, qf), e.rect(16, 22, 8, 1, qf), e.rect(16, 18, 1, 5, qf), 
    e.rect(23, 18, 1, 5, qf), e.rect(24, 18, 8, 1, qf), e.rect(24, 22, 8, 1, qf), e.rect(24, 18, 1, 5, qf), 
    e.rect(31, 18, 1, 5, qf)), e.ellipse(24, 26, 3, 2, `#e87878`), W(t, `clipboard`) && (e.rect(34, 28, 8, 10, `#a87848`), 
    e.rect(35, 30, 6, 6, `#f7f4ef`)), e.rect(18, 42, 4, 3, t.sub), e.rect(26, 42, 4, 3, t.sub);
}

function Xf(e, t) {
    e.ellipse(24, 42, 10, 3, `#00000033`), e.ellipse(16, 12, 4, 5, t.main), e.ellipse(32, 12, 4, 5, t.main), 
    e.ellipse(16, 14, 2, 3, `#f2b6c6`), e.ellipse(32, 14, 2, 3, `#f2b6c6`), (W(t, `hoodie`) || W(t, `cape`)) && e.ellipse(24, 18, 14, 10, t.accent), 
    e.ellipse(24, 22, 13, 12, t.main), e.ellipse(24, 26, 8, 7, t.sub), t.pattern === `tabby` && (e.rect(20, 16, 2, 6, `#6e7480`), 
    e.rect(26, 16, 2, 6, `#6e7480`)), e.ellipse(24, 36, 12, 9, W(t, `hoodie`) || W(t, `cape`) ? t.accent : t.main), 
    W(t, `badge`) && (e.rect(28, 32, 5, 6, `#f7f4ef`), e.rect(30, 28, 1, 4, `#3d5a80`)), 
    W(t, `coffee`) && (e.rect(34, 30, 6, 5, `#6b3e2a`), e.rect(35, 28, 4, 2, `#f4efe4`)), 
    G(e, 18, 20, t), G(e, 26, 20, t), e.px(23, 26, `#f2b6c6`), e.px(25, 26, `#f2b6c6`), 
    e.ellipse(40, 34, 8, 3, t.main), e.rect(38, 33, 2, 2, `#6e7480`), e.rect(42, 33, 2, 2, `#6e7480`);
}

function Zf(e, t) {
    e.ellipse(24, 30, 16, 12, t.main), e.ellipse(24, 26, 12, 8, t.sub), e.ellipse(24, 28, 6, 5, t.accent), 
    G(e, 22, 26, t);
}

function Qf(e, t) {
    e.ellipse(24, 34, 14, 12, t.sub), e.ellipse(24, 22, 12, 10, t.main), e.rect(14, 12, 4, 6, t.main), 
    e.rect(30, 12, 4, 6, t.main), G(e, 18, 20, t), G(e, 26, 20, t), e.ellipse(24, 26, 4, 3, t.accent), 
    W(t, `bell`) && e.rect(22, 30, 4, 4, `#e6c15a`);
}

function $f(e, t) {
    e.ellipse(18, 24, 10, 8, t.main), e.ellipse(30, 22, 12, 9, t.main), e.ellipse(24, 30, 14, 8, t.sub), 
    G(e, 26, 20, t), W(t, `swirl`) && e.ellipse(24, 34, 6, 3, t.accent);
}

function ep(e, t) {
    e.rect(22, 8, 4, 4, t.accent), e.ellipse(24, 24, 12, 14, t.main), e.ellipse(24, 24, 7, 9, t.sub), 
    G(e, 20, 22, t), W(t, `ribbon`) && e.rect(12, 16, 4, 10, t.accent);
}

function tp(e, t) {
    e.ellipse(24, 34, 12, 10, t.main), e.ellipse(30, 18, 8, 7, t.main), e.ellipse(34, 20, 4, 3, t.sub), 
    G(e, 32, 16, t), e.rect(16, 40, 3, 4, t.accent), e.rect(26, 40, 3, 4, t.accent), 
    (W(t, `antler`) || t.stage > 1) && (e.rect(26, 8, 2, 6, t.accent), e.rect(32, 8, 2, 6, t.accent));
}

function np(e, t) {
    e.ellipse(16, 22, 8, 12, t.sub), e.ellipse(32, 22, 8, 12, t.sub), e.ellipse(24, 26, 8, 12, t.main), 
    G(e, 22, 16, t), W(t, `armor`) && e.rect(20, 20, 8, 10, t.accent);
}

function rp(e, t) {
    W(t, `frost`) && e.ellipse(24, 26, 16, 15, t.sub), e.ellipse(24, 26, 14, 13, t.main), 
    e.rect(22, 10, 4, 6, `#5e9a45`), G(e, 18, 24, t), G(e, 26, 24, t);
}

function ip(e, t) {
    e.ellipse(24, 18, 16, 8, t.main), e.rect(23, 18, 2, 20, t.accent), e.rect(16, 36, 14, 2, t.sub), 
    G(e, 20, 16, t);
}

function ap(e, t) {
    e.ellipse(24, 28, 14, 12, t.main), e.ellipse(24, 30, 8, 6, t.sub), G(e, 18, 24, t), 
    G(e, 26, 24, t), W(t, `pearl`) && e.ellipse(24, 34, 3, 3, t.accent), W(t, `straw`) && e.rect(30, 14, 2, 12, `#e07a5f`);
}

function op(e, t) {
    e.ellipse(24, 28, 12, 10, t.main), e.ellipse(24, 30, 6, 5, t.sub), e.rect(20, 14, 3, 5, t.accent), 
    G(e, 20, 24, t);
}

var sp = {
    bird: Jf,
    canid: Yf,
    feline: Xf,
    bivalve: Zf,
    lion: Qf,
    cloud: $f,
    lantern: ep,
    deer: tp,
    cicada: np,
    citrus: rp,
    umbrella: ip,
    slime: ap,
    generic: op
};

function cp(e) {
    let t = new Kf(48, 48);
    return (sp[e.body] ?? op)(t, e), t;
}

var lp = null;

function up(e, t, n, r, i, a = !1) {
    let o = cp(t);
    lp ||= document.createElement(`canvas`), lp.width = o.w, lp.height = o.h;
    let s = lp.getContext(`2d`);
    if (!s) return;
    let c = new ImageData(new Uint8ClampedArray(o.buf), o.w, o.h);
    s.putImageData(c, 0, 0), e.imageSmoothingEnabled = !1, e.save(), a ? (e.translate(n + i, r), 
    e.scale(-1, 1), e.drawImage(lp, 0, 0, i, i)) : e.drawImage(lp, n, r, i, i), e.restore();
}

var dp = new Map, fp = ``, pp = 0;

function mp(e) {
    return e === `r` || e === `g`;
}

function hp(e) {
    return e === `.` || e === `s` || e === `f` || e === `e`;
}

function gp(e, t, n) {
    return e + `:` + t + `,` + n;
}

function _p() {
    return {
        bend: 0,
        vel: 0,
        part: 0,
        partVel: 0
    };
}

function vp(e, t, n) {
    let r = gp(e, t, n), i = dp.get(r);
    return i || (i = _p(), dp.set(r, i)), i;
}

function yp(e, t, n, r, i, a) {
    let o = t + (-i * (e - n) - a * t) * r;
    return {
        value: e + o * r,
        vel: o
    };
}

function bp(e, t, n, r) {
    let i = e + .5, a = t + .5, o = Math.sin(r * 1.35 + e * .62 + t * .37) * .16, s = 0;
    for (let e of n) {
        let t = i - e.x, n = a - e.y, r = Math.hypot(t, n);
        if (r >= e.reach) continue;
        let c = 1 - r / e.reach, l = Math.hypot(e.dx, e.dy), u = Math.sign(Math.abs(t) > .08 ? t : l > .02 ? e.dx || t || 1 : t || 1), d = l > .02 ? Math.sign(e.dx || u) : u;
        o += (u * .72 + d * .28) * c, s = Math.max(s, c);
    }
    return {
        bend: Math.max(-1.35, Math.min(1.35, o)),
        part: s
    };
}

function xp(e, t, n, r, i) {
    e !== fp && (dp.clear(), fp = e);
    let a = Math.min(.05, Math.max(.008, pp ? (r - pp) / 1e3 : .016));
    pp = r;
    let o = r / 1e3;
    if (i) for (let r = 0; r < t.length; r++) {
        let i = t[r] ?? ``;
        for (let t = 0; t < i.length; t++) {
            if (!mp(i[t] ?? ``)) continue;
            let s = vp(e, t, r), c = bp(t, r, n, o), l = yp(s.bend, s.vel, c.bend, a, 52, 14), u = yp(s.part, s.partVel, c.part, a, 58, 16);
            s.bend = l.value, s.vel = l.vel, s.part = Math.max(0, Math.min(1.15, u.value)), 
            s.partVel = u.vel;
        }
    }
}

var Sp = 1280, Cp = 720;

function wp(e) {
    Sp = e.canvas?.width || 1280, Cp = e.canvas?.height || 720;
}

function Tp(e, t, n) {
    return e > -n && t > -n && e < Sp + n && t < Cp + n;
}

function Ep(e, t, n) {
    return e.rows[n]?.[t] ?? ``;
}

function Dp(e, t, n, r, i) {
    if (t.id === `bay-town`) for (let a = 0; a < t.rows.length; a++) {
        let o = t.rows[a] ?? ``;
        for (let t = 0; t < o.length; t++) {
            if (o[t] !== `,`) continue;
            let s = t * i - n, c = a * i - r;
            if (!Tp(s, c, i)) continue;
            let l = bu(t, a);
            e.fillStyle = l === 0 ? `rgba(214, 196, 150, 0.16)` : l === 1 ? `rgba(168, 148, 108, 0.14)` : `rgba(232, 214, 168, 0.12)`, 
            e.fillRect(s + 4 + l * 3, c + 6, i * .28, 3), l === 2 && (e.fillStyle = `rgba(120, 96, 64, 0.18)`, 
            e.fillRect(s + i * .55, c + i * .62, i * .22, 2));
        }
    }
}

function Op(e, t, n, r, i, a) {
    if (t.id === `bay-town`) for (let t of [ {
        x: 4,
        y: 15,
        kind: `barrel`
    }, {
        x: 7,
        y: 15,
        kind: `crate`
    }, {
        x: 21,
        y: 15,
        kind: `pot`
    }, {
        x: 24,
        y: 15,
        kind: `pot`
    } ]) {
        let o = t.x * i - n, s = t.y * i - r;
        if (!Tp(o, s, i)) continue;
        let c = Math.sin(a * 1.1 + t.x) * 1.2;
        e.fillStyle = `rgba(28, 36, 28, 0.22)`, e.beginPath(), e.ellipse(o + i * .28, s + i * .86, i * .16, i * .05, 0, 0, Math.PI * 2), 
        e.fill(), t.kind === `barrel` ? (e.fillStyle = `#8a5a32`, e.fillRect(o + i * .16, s + i * .52, i * .24, i * .3), 
        e.strokeStyle = `#5a3820`, e.strokeRect(o + i * .16, s + i * .58, i * .24, 2)) : t.kind === `crate` ? (e.fillStyle = `#c4a06a`, 
        e.fillRect(o + i * .14, s + i * .56, i * .28, i * .24)) : (e.fillStyle = `#c46a4a`, 
        e.beginPath(), e.ellipse(o + i * .28, s + i * .7, i * .1, i * .08, 0, 0, Math.PI * 2), 
        e.fill(), e.fillStyle = `#f2a0b4`, e.beginPath(), e.ellipse(o + i * .28 + c, s + i * .58, 3, 2, 0, 0, Math.PI * 2), 
        e.fill());
    }
}

function kp(e, t, n, r, i, a) {
    if (t.id !== `bay-town`) return;
    let o = pu.x * i - n, s = pu.y * i - r;
    if (!Tp(o, s, i)) return;
    let c = o + i * .72, l = s + i * .55, u = a * .7;
    e.save(), e.strokeStyle = `#6b4226`, e.lineWidth = 3, e.beginPath(), e.arc(c, l, i * .28, 0, Math.PI * 2), 
    e.stroke();
    for (let t = 0; t < 6; t++) {
        let n = u + t * Math.PI / 3;
        e.beginPath(), e.moveTo(c, l), e.lineTo(c + Math.cos(n) * i * .28, l + Math.sin(n) * i * .28), 
        e.stroke();
    }
    e.fillStyle = `#8a6232`, e.beginPath(), e.arc(c, l, 4, 0, Math.PI * 2), e.fill(), 
    e.restore();
}

function Ap(e, t, n, r, i, a, o) {
    if (t.id !== `bay-town` || !o) return;
    let s = 4 * i - n, c = 12 * i - r;
    Tp(s, c, i) && (e.fillStyle = `rgba(232, 120, 48, ${.18 + .1 * Math.sin(a * 3.1 + xu(4, 12))})`, 
    e.beginPath(), e.ellipse(s + i * .4, c + i * .7, i * .22, i * .1, 0, 0, Math.PI * 2), 
    e.fill(), Math.sin(a * 7.4) > .72 && (e.fillStyle = `rgba(255, 214, 120, 0.7)`, 
    e.fillRect(s + i * .48, c + i * .42, 2, 2)));
    let l = Math.floor(a / 40 % 4) >= 3;
    for (let t of [ {
        x: 6,
        y: 12
    }, {
        x: 22,
        y: 12
    } ]) {
        let a = t.x * i - n, o = t.y * i - r;
        Tp(a, o, i) && (e.save(), e.beginPath(), e.rect(a + i * .34, o + i * .38, i * .22, i * .18), 
        e.clip(), e.fillStyle = l ? `rgba(255, 214, 120, 0.34)` : `rgba(214, 236, 255, 0.28)`, 
        e.fillRect(a + i * .34, o + i * .38, i * .22, i * .18), l || (e.strokeStyle = `rgba(255, 255, 255, 0.55)`, 
        e.beginPath(), e.moveTo(a + i * .36, o + i * .52), e.lineTo(a + i * .5, o + i * .4), 
        e.stroke()), e.restore());
    }
    let u = 18 * i - n, d = 14 * i - r;
    if (Tp(u, d, i)) {
        let t = Math.sin(a * 2.2) * 4;
        e.strokeStyle = `#6b4226`, e.beginPath(), e.moveTo(u + 8, d + i * .2), e.lineTo(u + 8, d + i * .78), 
        e.stroke(), e.fillStyle = `#c45a4a`, e.beginPath(), e.moveTo(u + 8, d + i * .22), 
        e.lineTo(u + 22 + t, d + i * .3), e.lineTo(u + 8, d + i * .4), e.fill();
    }
    let f = 21 * i - n, p = 12 * i - r;
    if (Tp(f, p, i)) {
        let t = Math.sin(a * 1.6 + xu(21, 12)) * 3;
        e.fillStyle = `rgba(214, 92, 72, 0.55)`, e.beginPath(), e.moveTo(f + 4, p + i * .28), 
        e.lineTo(f + i * .9, p + i * .28), e.lineTo(f + i * .82 + t, p + i * .48), e.lineTo(f + 8 - t, p + i * .48), 
        e.closePath(), e.fill();
    }
    let m = 8 * i - n, h = 6 * i - r;
    if (Tp(m, h, i)) {
        let t = Math.sin(a * 1.8 + xu(8, 6)) * 2;
        e.fillStyle = `rgba(28, 36, 28, 0.18)`, e.beginPath(), e.ellipse(m + i * .5, h + i * .78, 8, 3, 0, 0, Math.PI * 2), 
        e.fill(), e.fillStyle = `#f0d2a0`, e.beginPath(), e.ellipse(m + i * .5, h + i * .52 + t, 7, 6, 0, 0, Math.PI * 2), 
        e.fill(), e.fillStyle = `#3d2a18`, e.fillRect(m + i * .42, h + i * .48 + t, 2, 2), 
        e.fillRect(m + i * .54, h + i * .48 + t, 2, 2);
    }
    for (let t of [ {
        x: 3,
        y: 7
    }, {
        x: 12,
        y: 15
    }, {
        x: 19,
        y: 7
    } ]) {
        let o = t.x * i - n, s = t.y * i - r;
        if (!Tp(o, s, i)) continue;
        let c = Math.sin(a * 1.3 + t.x) * 2;
        e.fillStyle = `rgba(92, 122, 58, 0.22)`, e.beginPath(), e.ellipse(o + i * .5, s + i * .62, i * .28, i * .12, 0, 0, Math.PI * 2), 
        e.fill(), e.fillStyle = `#f2a0b4`, e.beginPath(), e.ellipse(o + i * .38 + c, s + i * .48, 2.4, 1.6, 0, 0, Math.PI * 2), 
        e.fill(), e.fillStyle = `#f3d36a`, e.beginPath(), e.ellipse(o + i * .58 - c, s + i * .5, 2.2, 1.5, 0, 0, Math.PI * 2), 
        e.fill();
    }
}

function jp(e, t, n, r, i, a, o) {
    if (o && (t.id === `bay-town` || t.id === `field-route`)) for (let o = 0; o < t.rows.length; o++) {
        let s = t.rows[o] ?? ``;
        for (let c = 0; c < s.length; c++) {
            if (s[c] !== `~`) continue;
            let l = c * i - n, u = o * i - r;
            if (!Tp(l, u, i)) continue;
            let d = Ep(t, c - 1, o) !== `~` || Ep(t, c + 1, o) !== `~`;
            d && (e.fillStyle = `rgba(36, 52, 40, 0.22)`, e.fillRect(l, u + i * .78, i, i * .18), 
            e.fillStyle = `#8a8474`, e.beginPath(), e.ellipse(l + i * .22, u + i * .72, 4, 2.4, .2, 0, Math.PI * 2), 
            e.fill());
            let f = l + (a * 12 + c * 9) % i;
            if (e.fillStyle = `rgba(196, 150, 72, 0.45)`, e.beginPath(), e.ellipse(f, u + i * .4 + Math.sin(a + c) * 2, 3.2, 1.4, .4, 0, Math.PI * 2), 
            e.fill(), t.id === `field-route` && d) {
                let t = Math.sin(a * 1.4 + c) * 3;
                e.strokeStyle = `rgba(86, 122, 62, 0.55)`, e.beginPath(), e.moveTo(l + 6, u + i * .8), 
                e.quadraticCurveTo(l + 8 + t, u + i * .4, l + 10 + t, u + i * .28), e.stroke();
            }
        }
    }
}

function Mp(e, t, n, r, i, a) {
    if (t.id === `field-route`) {
        for (let a = 0; a < t.rows.length; a++) {
            let o = t.rows[a] ?? ``;
            for (let s = 0; s < o.length; s++) {
                let c = o[s] ?? ``, l = s * i - n, u = a * i - r;
                if (Tp(l, u, i)) {
                    if (c === `r` || c === `g`) {
                        let n = yu(t.id, s, a), r = (yu(t.id, s + 1, a) + n) % 3 - 1;
                        e.fillStyle = n === 0 ? `rgba(92, 122, 58, 0.2)` : n === 1 ? `rgba(120, 140, 70, 0.18)` : n === 2 ? `rgba(78, 110, 52, 0.2)` : `rgba(140, 150, 78, 0.16)`, 
                        e.beginPath(), e.ellipse(l + i * .5 + r * 3, u + i * .55, i * (.28 + n * .03), i * .2, .2, 0, Math.PI * 2), 
                        e.fill();
                    }
                    c === `,` && (s === 16 || a === 8 || a === 9) && (e.strokeStyle = `rgba(120, 92, 54, 0.28)`, 
                    e.beginPath(), e.moveTo(l + 6, u + i * .42), e.lineTo(l + i - 6, u + i * .48), e.moveTo(l + 8, u + i * .62), 
                    e.lineTo(l + i - 8, u + i * .66), e.stroke());
                }
            }
        }
        for (let t of [ {
            x: 13,
            y: 6,
            kind: `tool`
        }, {
            x: 8,
            y: 7,
            kind: `straw`
        } ]) {
            let o = t.x * i - n, s = t.y * i - r;
            if (Tp(o, s, i)) {
                if (t.kind === `rice` || t.kind === `ripe`) {
                    let n = Math.sin(a * 1.3 + t.x) * 2;
                    e.strokeStyle = t.kind === `ripe` ? `#e0bc4a` : `#d2c06a`, e.lineWidth = 2;
                    for (let t = 0; t < 5; t++) e.beginPath(), e.moveTo(o + 6 + t * 7, s + i * .82), 
                    e.lineTo(o + 6 + t * 7 + n, s + i * .28), e.stroke();
                    e.lineWidth = 1;
                } else t.kind === `tool` ? (e.strokeStyle = `#6b4226`, e.beginPath(), e.moveTo(o + 10, s + i * .7), 
                e.lineTo(o + 18, s + i * .38), e.stroke()) : t.kind === `straw` && (e.fillStyle = `#d2ae62`, 
                e.beginPath(), e.ellipse(o + i * .5, s + i * .62, 14, 8, 0, 0, Math.PI * 2), e.fill(), 
                e.strokeStyle = `#8a6a32`, e.beginPath(), e.moveTo(o + i * .32, s + i * .62), e.lineTo(o + i * .68, s + i * .62), 
                e.stroke());
            }
        }
    }
}

function Np(e, t, n, r, i, a) {
    if (t.kind === `cave`) for (let t of [ {
        x: 23,
        y: 33
    }, {
        x: 22,
        y: 8
    }, {
        x: 16,
        y: 21
    }, {
        x: 30,
        y: 21
    }, {
        x: 23,
        y: 18
    } ]) {
        let a = t.x * i - n, o = t.y * i - r;
        if (!Tp(a, o, i)) continue;
        let s = e.createRadialGradient(a + i / 2, o + i * .4, i * .15, a + i / 2, o + i * .7, i * 2.8);
        s.addColorStop(0, `rgba(255, 220, 150, 0.28)`), s.addColorStop(.35, `rgba(255, 196, 110, 0.12)`), 
        s.addColorStop(.72, `rgba(255, 186, 96, 0.04)`), s.addColorStop(1, `rgba(255, 196, 110, 0)`), 
        e.fillStyle = s, e.beginPath(), e.ellipse(a + i / 2, o + i * .62, i * 2.1, i * 2.4, 0, 0, Math.PI * 2), 
        e.fill();
    }
}

function Pp(e, t, n, r, i, a, o) {
    wp(e);
    let s = Yd(o), c = a / 1e3;
    Dp(e, t, n, r, i), Mp(e, t, n, r, i, c), jp(e, t, n, r, i, c, s), Np(e, t, n, r, i, c);
}

function Fp(e,t,n,r,i,a,o){
    if(t.id==='bay-town')bantuWorld44.furnace(e,n,r,i,a,Yd(o));
}

function Ip(e, t, n, r, i, a, o) {
    wp(e);
}

var Lp = 1280, Rp = 720;

function zp(e) {
    Lp = e.canvas?.width || 1280, Rp = e.canvas?.height || 720;
}

var Bp = [], Vp = ``, Hp = new Map;

function Up(e) {
    return e === `left` ? {
        dx: -1,
        dy: 0
    } : e === `right` ? {
        dx: 1,
        dy: 0
    } : e === `up` ? {
        dx: 0,
        dy: -1
    } : {
        dx: 0,
        dy: 1
    };
}

function Wp(e) {
    return e.map(e => {
        let t = e.walking ? Up(e.dir) : {
            dx: 0,
            dy: 0
        };
        return {
            x: e.x + .5,
            y: e.y + .55,
            dx: t.dx,
            dy: t.dy,
            reach: 1.55
        };
    });
}

function Gp(e, t, n) {
    return e > -n && t > -n && e < Lp + n && t < Rp + n;
}

function Kp(e, t, n, r, i, a, o) {
    let s = t.rows;
    for (let t = 0; t < s.length; t++) {
        let c = s[t] ?? ``;
        for (let l = 0; l < c.length; l++) {
            if (c[l] !== `~`) continue;
            let u = l * i - n, d = t * i - r;
            if (!Gp(u, d, i)) continue;
            e.save(), e.beginPath(), e.rect(u, d, i, i), e.clip(), (s[t - 1]?.[l] === `=` || s[t + 1]?.[l] === `=` || c[l - 1] === `=` || c[l + 1] === `=`) && (e.fillStyle = `rgba(12, 32, 48, 0.46)`, 
            e.fillRect(u, d, i, i));
            let f = o ? 4 : 2;
            for (let n = 0; n < f; n++) {
                let r = Math.sin(a * 1.35 + l * .7 + t * .45 + n * 1.3) * (o ? 2.2 : .9);
                e.strokeStyle = n % 2 ? `rgba(236, 250, 255, 0.42)` : `rgba(120, 186, 206, 0.28)`, 
                e.lineWidth = o ? 1.6 : 1.1, e.beginPath();
                for (let t = 0; t <= 6; t++) {
                    let o = u + t / 6 * i, s = d + i * (.28 + n * .22) + r + Math.sin(a * 1.4 + t * .9 + l * .3 + n) * 1.1;
                    t === 0 ? e.moveTo(o, s) : e.quadraticCurveTo(o - i / 12, s + Math.sin(a + t + n) * .6, o, s);
                }
                e.stroke();
            }
            if (o) for (let n = 0; n < 2; n++) {
                let r = .5 + .5 * Math.sin(a * 2.1 + l * 1.7 + t * .9 + n * 2.4);
                if (r < .62) continue;
                let o = u + i * (.22 + (l * 3 + t + n * 5) % 7 * .09), s = d + i * (.3 + (t * 2 + l + n * 3) % 5 * .1);
                e.globalAlpha = .22 + r * .28, e.fillStyle = `#f7fdff`, e.beginPath(), e.ellipse(o, s, 1.6, .8, .3, 0, Math.PI * 2), 
                e.fill(), e.globalAlpha = 1;
            }
            let p = (e, t) => {
                let n = s[t]?.[e];
                return !!n && n !== `~` && n !== `=`;
            };
            e.strokeStyle = `rgba(236, 250, 255, 0.55)`, e.lineWidth = 1.4, (p(l - 1, t) || p(l + 1, t) || p(l, t - 1) || p(l, t + 1)) && (e.globalAlpha = .35 + .25 * Math.sin(a * 2.4 + l + t), 
            e.beginPath(), p(l - 1, t) && (e.moveTo(u + 1, d + 2), e.quadraticCurveTo(u + 4, d + i * .5, u + 1, d + i - 2)), 
            p(l + 1, t) && (e.moveTo(u + i - 1, d + 2), e.quadraticCurveTo(u + i - 4, d + i * .5, u + i - 1, d + i - 2)), 
            e.stroke(), e.globalAlpha = 1), e.restore();
        }
    }
}

function qp(e, t, n, r, i, a) {
    for (let o = 0; o < t.rows.length; o++) {
        let s = t.rows[o] ?? ``;
        for (let c = 0; c < s.length; c++) {
            if (!hp(s[c] ?? ``)) continue;
            let l = c * i - n, u = o * i - r;
            if (!Gp(l, u, i)) continue;
            let d = t.rows[o]?.[c - 1] === `H` || t.rows[o]?.[c + 1] === `H` || t.rows[o - 1]?.[c] === `H` || t.rows[o + 1]?.[c] === `H`, f = d ? 4 : 3;
            for (let t = 0; t < f; t++) {
                let n = l + 6 + (t * 11 + c * 5 + o * 3) % Math.max(8, i - 10), r = u + i * .78, s = Math.sin(a * 1.5 + c * .7 + o * .4 + t) * 3.2;
                e.fillStyle = t % 2 ? `rgba(118, 150, 78, 0.28)` : `rgba(146, 168, 92, 0.22)`, e.beginPath(), 
                e.ellipse(n + s * .4, r - i * .16, 2.2, i * .16, s * .04, 0, Math.PI * 2), e.fill();
            }
            if (d) {
                let t = l + i * .55 + Math.sin(a * 1.2 + c) * 2, n = u + i * .42;
                e.fillStyle = Jp(c, o), e.beginPath(), e.ellipse(t, n, 2.4, 1.6, Math.sin(a + c) * .4, 0, Math.PI * 2), 
                e.fill();
            }
        }
    }
}

function Jp(e, t) {
    let n = [ `#f2a0b4`, `#f3d36a`, `#f7f1d2`, `#d7a0e0` ];
    return n[(e + t * 3) % n.length] ?? `#f2a0b4`;
}

function Yp(e, t, n, r, i, a) {
    if (t.id !== `bay-town` && t.id !== `field-route`) for (let o = 0; o < t.rows.length; o++) {
        let s = t.rows[o] ?? ``;
        for (let t = 0; t < s.length; t++) {
            if (s[t] !== `t`) continue;
            let c = t * i - n, l = o * i - r;
            if (Gp(c, l, i)) for (let n = 0; n < 3; n++) {
                let r = Math.sin(a * 1.15 + t * .6 + o * .35 + n) * 5.2;
                e.fillStyle = n % 2 ? `rgba(72, 118, 58, 0.34)` : `rgba(112, 150, 72, 0.28)`, e.beginPath(), 
                e.ellipse(c + i * .5 + r, l + i * .38 + n * 3, i * .3, i * .18, r * .05, 0, Math.PI * 2), 
                e.fill();
            }
        }
    }
}

function Xp(e, t, n, r, i, a, o) {
    let s = e.createLinearGradient(0, 0, Lp * .78, Rp * .86);
    if (s.addColorStop(0, `rgba(255, 214, 132, 0.3)`), s.addColorStop(.38, `rgba(255, 206, 120, 0.1)`), 
    s.addColorStop(1, `rgba(92, 78, 48, 0.08)`), e.fillStyle = s, e.fillRect(0, 0, Lp, Rp), 
    o) {
        e.save(), e.globalAlpha = .08, e.fillStyle = `#ffe7a8`;
        for (let t = 0; t < 4; t++) e.beginPath(), e.moveTo(40 + t * 70, 0), e.lineTo(180 + t * 90, 0), 
        e.lineTo(320 + t * 110, Rp), e.lineTo(140 + t * 90, Rp), e.closePath(), e.fill();
        e.restore();
        for (let a = 0; a < t.rows.length; a++) {
            let o = t.rows[a] ?? ``;
            for (let t = 0; t < o.length; t++) {
                let s = o[t] ?? ``;
                if (s !== `H` && s !== `t` && s !== `F`) continue;
                let c = t * i - n + i * .58, l = a * i - r + i * .78;
                if (!Gp(c, l, i)) continue;
                let u = s === `H` ? i * .42 : i * .3, d = e.createRadialGradient(c + 6, l + 5, 1, c + 6, l + 5, u);
                d.addColorStop(0, `rgba(22, 34, 28, 0.38)`), d.addColorStop(1, `rgba(22, 34, 28, 0)`), 
                e.fillStyle = d, e.beginPath(), e.ellipse(c + 5, l + 4, u, u * .34, .2, 0, Math.PI * 2), 
                e.fill();
            }
        }
    }
}

function Zp(e, t) {
    for (let [n, r] of [ {
        speed: 18,
        y: 90,
        scale: 1.15,
        phase: 0
    }, {
        speed: 14,
        y: 230,
        scale: .92,
        phase: 180
    }, {
        speed: 11,
        y: 370,
        scale: 1.35,
        phase: 420
    }, {
        speed: 16,
        y: 510,
        scale: .8,
        phase: 90
    }, {
        speed: 12,
        y: 640,
        scale: 1.05,
        phase: 260
    } ].entries()) {
        let i = (t * r.speed + r.phase) % (Lp + 420) - 200, a = ((r.y + t * 4.5 + Math.sin(t * .13 + n) * 10) % (Rp + 160) + Rp + 160) % (Rp + 160) - 80;
        for (let [t, o, s] of [ [ 0, 0, 78 ], [ 46, -10, 54 ], [ -42, 8, 48 ], [ 18, 16, 40 ], [ -16, -18, 36 ] ]) {
            let c = s * r.scale, l = e.createRadialGradient(i + t * r.scale, a + o, 4, i + t * r.scale, a + o, c * 1.7);
            l.addColorStop(0, `rgba(42, 54, 38, 0.2)`), l.addColorStop(.55, `rgba(42, 54, 38, 0.1)`), 
            l.addColorStop(1, `rgba(42, 54, 38, 0)`), e.fillStyle = l, e.beginPath(), e.ellipse(i + t * r.scale, a + o, c * 1.35, c * .72, -.2 + n * .05, 0, Math.PI * 2), 
            e.fill();
        }
    }
}

function Qp(e, t) {
    for (let n = 0; n < 3; n++) {
        let r = (t * (16 + n * 3) + n * 280) % (Lp + 80) - 40, i = 48 + n * 36 + Math.sin(t * .8 + n) * 10, a = Math.sin(t * 6 + n) * 3;
        e.save(), e.globalAlpha = .38, e.strokeStyle = `#5c5346`, e.lineWidth = 1.4, e.beginPath(), 
        e.moveTo(r - 7, i + a), e.quadraticCurveTo(r - 2, i - 3, r, i), e.quadraticCurveTo(r + 2, i - 3, r + 7, i + a), 
        e.stroke(), e.restore();
    }
}

function $p(e, t, n, r, i, a, o) {
    for (let s = 0; s < t.rows.length; s++) {
        let c = t.rows[s] ?? ``;
        for (let l = 0; l < c.length; l++) {
            if (!mp(c[l] ?? ``)) continue;
            let u = l * i - n, d = s * i - r;
            if (!Gp(u, d, i)) continue;
            let f = o ? vp(t.id, l, s) : {
                bend: bp(l, s, [], a).bend,
                vel: 0,
                part: 0,
                partVel: 0
            }, p = o ? 7 : 4;
            e.fillStyle = `rgba(62, 78, 42, 0.16)`, e.beginPath(), e.ellipse(u + i * .5, d + i * .86, i * .38, i * .1, 0, 0, Math.PI * 2), 
            e.fill();
            for (let t = 0; t < p; t++) {
                let n = u + 6 + (t + .5) * ((i - 12) / p), r = d + i * .9, c = i * (.42 + t % 3 * .06), m = Math.sin(a * 1.35 + l * .7 + s * .35 + t * .55) * (o ? 2.4 : 1) + f.bend * i * .18;
                e.fillStyle = t % 3 == 0 ? `rgba(108, 132, 72, 0.42)` : t % 3 == 1 ? `rgba(132, 150, 84, 0.36)` : `rgba(156, 164, 96, 0.32)`, 
                e.beginPath(), e.ellipse(n + m * .45, r - c * .45, 5.4, c * .55, m * .03, 0, Math.PI * 2), 
                e.fill();
            }
        }
    }
}

function em(e, t, n, r, i, a, o) {
    if (o) for (let o = 0; o < t.rows.length; o++) {
        let s = t.rows[o] ?? ``;
        for (let c = 0; c < s.length; c++) {
            if (!mp(s[c] ?? ``)) continue;
            let l = vp(t.id, c, o);
            if (l.part < .16) continue;
            let u = c * i - n, d = o * i - r;
            if (Gp(u, d, i)) for (let t = 0; t < 6; t++) {
                let n = t < 3 ? -1 : 1, r = u + i * .5 + n * (4 + l.part * i * .18) + t % 3 * n * 2, o = n * (5 + l.part * 8) + l.bend * 3 + Math.sin(a * 2.1 + t) * 1.1;
                e.fillStyle = t % 2 ? `rgba(112, 136, 74, 0.4)` : `rgba(148, 160, 92, 0.34)`, e.beginPath(), 
                e.ellipse(r + o * .3, d + i * .62, 5.2, i * .22, n * .25, 0, Math.PI * 2), e.fill();
            }
        }
    }
}

function tm(e, t) {
    for (let n = 0; n < 7; n++) {
        let r = (t * (12 + n * 2) + n * 170) % (Lp + 40) - 20, i = 80 + (n * 83 + Math.sin(t * .7 + n) * 18) % 520;
        e.globalAlpha = .28, e.fillStyle = n % 2 ? `#f4c6d0` : `#f7efd2`, e.beginPath(), 
        e.ellipse(r, i, 3.2, 1.5, t * .4 + n, 0, Math.PI * 2), e.fill();
    }
    for (let n = 0; n < 8; n++) {
        let r = (t * (8 + n) + n * 140) % (Lp + 30) - 10, i = 60 + (n * 71 + Math.cos(t * .5 + n) * 12) % 560;
        e.globalAlpha = .18 + .1 * (.5 + .5 * Math.sin(t * 1.6 + n)), e.fillStyle = `#fff6d8`, 
        e.beginPath(), e.arc(r, i, 1.1, 0, Math.PI * 2), e.fill();
    }
    e.globalAlpha = 1;
}

function nm(e, t) {
    Vp !== e.id && (Bp.length = 0, Hp = new Map, Vp = e.id);
    for (let t = 0; t < e.rows.length; t++) {
        let n = e.rows[t] ?? ``;
        for (let r = 0; r < n.length; r++) {
            if (!mp(n[r] ?? ``)) continue;
            let i = vp(e.id, r, t), a = r + `,` + t, o = Hp.get(a) ?? 0;
            if (i.part > .42 && o <= .42) for (let e = 0; e < 3; e++) Bp.push({
                x: r + .35 + e * .15,
                y: t + .45,
                vx: (e - 1) * .35 + i.bend * .4,
                vy: -.55 - e * .08,
                life: .55,
                max: .55,
                spin: e
            });
            Hp.set(a, i.part);
        }
    }
}

function rm(e) {
    for (let t = Bp.length - 1; t >= 0; t--) {
        let n = Bp[t];
        n.life -= e, n.x += n.vx * e, n.y += n.vy * e, n.vy += .8 * e, n.life <= 0 && Bp.splice(t, 1);
    }
}

function im(e, t, n, r) {
    for (let i of Bp) e.globalAlpha = Math.max(0, i.life / i.max) * .8, e.fillStyle = i.spin % 2 ? `#8fbf62` : `#d5e7a4`, 
    e.beginPath(), e.ellipse(i.x * r - t, i.y * r - n, 2.8, 1.3, i.spin, 0, Math.PI * 2), 
    e.fill();
    e.globalAlpha = 1;
}

var am = 0;

function om(e, t, n, r, i, a, o, s, c, l, u = []) {
    zp(e);
    let d = Yd(o), f = a / 1e3;
    xp(t.id, t.rows, Wp(u), a, d), bantuWorld44.nature(e, t, n, r, i, f, d), d && (qp(e, t, n, r, i, f), 
    Yp(e, t, n, r, i, f)), $p(e, t, n, r, i, f, d), lm(e, t, n, r, i), Pp(e, t, n, r, i, a, o), 
    Xp(e, t, n, r, i, f, d);
}

function sm(e) {
    return e === `,` || e === `v` || e === `<` || e === `>` || e === `^`;
}

function cm(e) {
    return e === `.` || e === `g` || e === `r` || e === `s`;
}

function lm(e, t, n, r, i) {
    if (t.id === `bay-town` || t.id === `field-route`) for (let a = 0; a < t.rows.length; a++) {
        let o = t.rows[a] ?? ``;
        for (let s = 0; s < o.length; s++) {
            let c = o[s] ?? ``;
            if (!cm(c) && !sm(c)) continue;
            let l = s * i - n, u = a * i - r;
            if (Gp(l, u, i)) for (let [n, r] of [ [ 1, 0 ], [ -1, 0 ], [ 0, 1 ], [ 0, -1 ] ]) {
                let o = t.rows[a + r]?.[s + n] ?? ``;
                if (!(cm(c) && sm(o) || sm(c) && cm(o))) continue;
                let d = (s * 7 + a * 13 + n * 3) % 5 - 2;
                e.fillStyle = cm(c) ? `rgba(92, 122, 62, 0.42)` : `rgba(168, 132, 78, 0.38)`, e.beginPath(), 
                e.ellipse(l + i * .5 + n * i * .38, u + i * .5 + r * i * .38 + d, i * .16, i * .1, n ? .4 : 1.1, 0, Math.PI * 2), 
                e.fill(), e.fillStyle = `rgba(74, 108, 52, 0.34)`, e.fillRect(l + i * .42 + n * 6, u + i * .58 + r * 6, 3, 7);
            }
        }
    }
}

function um(e, t, n, r, i, a, o, s, c = null, l = 0, u = 0) {
    zp(e);
    let d = Yd(o), f = a / 1e3, p = Math.min(.05, Math.max(.008, am ? (a - am) / 1e3 : .016));
    am = a, d && (nm(t, a), rm(p)), em(e, t, n, r, i, f, d), d && (im(e, n, r, i), tm(e, f), 
    Qp(e, f), Zp(e, f)), Ip(e, t, n, r, i, a, o);
}

var dm = .94, fm = 1.92, pm = {
    "./assets/scenes/hero_m_traveler.webp": {
        visibleHeight: 233,
        footY: 244,
        top: 12
    },
    "./assets/scenes/hero_m_strawhat.webp": {
        visibleHeight: 233,
        footY: 244,
        top: 12
    },
    "./assets/scenes/hero_m_cloak.webp": {
        visibleHeight: 233,
        footY: 244,
        top: 12
    },
    "./assets/scenes/hero_m_vest.webp": {
        visibleHeight: 233,
        footY: 244,
        top: 12
    },
    "./assets/scenes/hero_f_traveler.webp": {
        visibleHeight: 233,
        footY: 244,
        top: 12
    },
    "./assets/scenes/hero_f_strawhat.webp": {
        visibleHeight: 234,
        footY: 244,
        top: 11
    },
    "./assets/scenes/hero_f_cloak.webp": {
        visibleHeight: 233,
        footY: 244,
        top: 12
    },
    "./assets/scenes/hero_f_vest.webp": {
        visibleHeight: 234,
        footY: 244,
        top: 11
    },
    "./assets/walk-cycles/player.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/walk-cycles/misui.webp": {
        visibleHeight: 231,
        footY: 243,
        top: 13
    },
    "./assets/walk-cycles/yuyou.webp": {
        visibleHeight: 231,
        footY: 242,
        top: 12
    },
    "./assets/walk-cycles/zhujiang.webp": {
        visibleHeight: 232,
        footY: 242,
        top: 11
    },
    "./assets/walk-cycles/zahuo.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/walk-cycles/field_hand.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/walk-cycles/cage_vendor.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/walk-cycles/cave_warden.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/scenes/npc_misui.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/scenes/npc_yuyou.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/scenes/npc_zhujiang.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/scenes/npc_zahuo.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    },
    "./assets/scenes/npc_villager.webp": {
        visibleHeight: 232,
        footY: 243,
        top: 12
    }
};

function mm(e) {
    return pm[e] ?? {
        visibleHeight: 232,
        footY: 243,
        top: 12
    };
}

function hm(e) {
    return 233 * (e * fm / 256);
}

function gm(e, t) {
    let n = hm(e), r = n / t.visibleHeight;
    return {
        target: n,
        px: r,
        cell: 256 * r,
        head: (t.footY - t.top) * r
    };
}

var _m = 16;

function vm(e, t, n = 3) {
    return e.x < t.x + t.w + n && e.x + e.w + n > t.x && e.y < t.y + t.h + n && e.y + e.h + n > t.y;
}

function ym(e) {
    let t = e.faceW ?? 34, n = e.faceH ?? 40;
    return {
        x: e.cx - t / 2,
        y: e.head,
        w: t,
        h: n
    };
}

function bm(e, t, n, r) {
    let i = [], a = e.map(ym), o = [ ...e ].sort((e, t) => Number(!!t.keep) - Number(!!e.keep) || e.head - t.head || e.cx - t.cx);
    for (let n of o) {
        let o = n.h ?? 24, s = n.w, c = n.head - _m, l = null;
        for (let e = 0; e < 12 && !l; e++) for (let r of [ 0, -52, 52, -104, 104, -156, 156, -208, 208 ]) {
            let u = Math.max(6, Math.min(t - s - 6, n.cx - s / 2 + r)), d = Math.max(6, c - o - e * 28), f = {
                id: n.id,
                x: u,
                y: d,
                w: s,
                h: o,
                alpha: 1
            };
            if (!(f.y + f.h > c) && !i.some(e => vm(f, e)) && !a.some(e => vm(f, e, 2))) {
                l = f;
                break;
            }
        }
        let u = Math.max(6, c - o), d = l ?? {
            id: n.id,
            x: Math.max(6, Math.min(t - s - 6, n.cx - s / 2 + (i.length % 2 == 0 ? -72 : 72))),
            y: u,
            w: s,
            h: o,
            alpha: 1
        };
        d.y + d.h > c && (d.y = Math.max(6, c - o));
        let f = e.length >= 3;
        d.alpha = r && !n.keep ? .18 : f && !n.keep ? .42 : 1, i.push(d);
    }
    return i;
}

function xm(e, t, n) {
    let r = {
        x: 18,
        y: 68
    }, i = {
        x: e - 392 - 18,
        y: 68
    }, a = Math.max(346, t - Math.max(168, Math.min(n, 220)) - 12), o = Math.max(414, t - 96), s = Math.max(180, o - 194), c = Math.min(188, Math.max(156, s * .62)), l = Math.min(268, Math.max(196, s * .78));
    return {
        portrait: !1,
        w: e,
        h: t,
        infoBottom: 186,
        stageTop: 194,
        stageBottom: o,
        controlsTop: a,
        foeCard: r,
        youCard: i,
        cardScale: 1,
        foe: {
            x: Math.round(e * .5),
            y: Math.round(194 + c * .58)
        },
        you: {
            x: Math.round(e * .27),
            y: Math.round(194 + s * .62)
        },
        youSize: Math.round(l),
        foeSize: Math.round(c)
    };
}

function Sm(e, t, n, r = 46) {
    let i = Math.min(.62, (e - 16) / 392), a = 392 * i, o = 108 * i, s = 118 * i, c = {
        x: 8,
        y: Math.round(r)
    }, l = {
        x: Math.round(e - a - 8),
        y: Math.round(r)
    }, u = e < 420;
    u && (l.x = 8, l.y = Math.round(c.y + o + 4));
    let d = Math.round(u ? l.y + s : c.y + Math.max(o, s)), f = d + 42, p = Math.max(f + 150, n - 8), m = Math.max(140, p - f), h = Math.round(Math.min(132, e * .34, m * .58)), g = Math.round(Math.min(142, e * .36, m * .64));
    return {
        portrait: !0,
        w: e,
        h: t,
        infoBottom: d,
        stageTop: f,
        stageBottom: p,
        controlsTop: n,
        foeCard: c,
        youCard: l,
        cardScale: i,
        foe: {
            x: Math.round(e - h * .52 - 16),
            y: Math.round(f + m * .38)
        },
        you: {
            x: Math.round(g * .52 + 14),
            y: Math.round(f + m * .68)
        },
        youSize: g,
        foeSize: h
    };
}

var Cm = {
    valley: {
        you: {
            x: .258,
            y: .822
        },
        foe: {
            x: .718,
            y: .558
        }
    },
    lake: {
        you: {
            x: .3,
            y: .78
        },
        foe: {
            x: .68,
            y: .56
        }
    },
    cave: {
        you: {
            x: .3,
            y: .76
        },
        foe: {
            x: .68,
            y: .58
        }
    },
    farm: {
        you: {
            x: .27,
            y: .8
        },
        foe: {
            x: .786,
            y: .618
        }
    },
    track: {
        you: {
            x: .3,
            y: .7
        },
        foe: {
            x: .808,
            y: .442
        }
    }
};

function wm(e) {
    return Cm[e] ?? Cm.valley;
}

function Tm(e, t) {
    return {
        x: t.x + e.x * t.w,
        y: t.y + e.y * t.h
    };
}

function Em(e, t, n) {
    return {
        x: Math.round(e.x),
        y: Math.round(e.y - t * n)
    };
}

function Dm(e, t) {
    return {
        x: 0,
        y: 0,
        w: e,
        h: t
    };
}

function Om(e, t, n, r, i, a, o) {
    let s = Math.max(1, n), c = Math.max(1, r), l = Math.max(e / s, t / c), u = s * l, d = c * l, f = (e - u) / 2, p = (t - d) / 2, m = Math.max(o.you.y, o.foe.y) * d, h = Math.min(o.you.y, o.foe.y) * d;
    return p + m > a - 6 && (p -= p + m - (a - 6)), p + h < i + 6 && (p += i + 6 - (p + h)), 
    f > 0 && (f = 0), p > 0 && (p = 0), f + u < e && (f = e - u), p + d < t && (p = t - d), 
    {
        x: f,
        y: p,
        w: u,
        h: d
    };
}

function km(e, t, n) {
    return Em(e, t, n);
}

var Am = 48, jm = 1280, K = `#d4b06a`, Mm = `#f6edd8`, q = `Cubic11, "WenQuanYi Micro Hei", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`, Nm = {
    ".": `#7fbf6a`,
    ",": `#d7c39a`,
    g: `#4f9a45`,
    r: `#6aaa4a`,
    s: `#e7d7a4`,
    f: `#2f6b3a`,
    e: `#3e5344`,
    u: `#1a5270`,
    "=": `#e6d3a1`,
    "+": `#c4a574`,
    p: `#8d6b4a`,
    D: `#6b4226`,
    ">": `#d7c39a`,
    "<": `#d7c39a`,
    "^": `#d7c39a`,
    v: `#d7c39a`,
    "~": `#3aa0c8`,
    W: `#1f6f93`,
    c: `#8ea0b0`,
    t: `#5d7a48`,
    "#": `#2e3542`,
    H: `#efe2c4`,
    F: `#245c34`,
    L: `#e07a5f`,
    b: `#4d5d6e`
}, Pm = {
    town: `城鎮`,
    route: `道路`,
    cave: `洞窟`,
    sea: `海域`,
    underwater: `水下`
};

function Fm(e) {
    return tl(e);
}

function Im(e, t, n) {
    let r = Nm[e] ?? `#666`;
    return (e === `.` || e === `g` || e === `r`) && (t + n) % 2 == 0 ? Lm(r, -12) : e === `~` && (t + n) % 3 == 0 ? `#67c3df` : r;
}

function Lm(e, t) {
    let n = parseInt(e.slice(1), 16), r = e => Math.max(0, Math.min(255, e + t));
    return `#` + [ r(n >> 16 & 255), r(n >> 8 & 255), r(n & 255) ].map(e => e.toString(16).padStart(2, `0`)).join(``);
}

function Rm(e, t, n, r, i) {
    return e === `bay-town` || e === `field-route` ? i > r * .72 ? Math.max(r / Math.max(1, t), i / Math.max(1, n)) : r / Math.max(1, t) : Am;
}

function zm(e) {
    return {
        w: e.canvas?.width || 1280,
        h: e.canvas?.height || 720
    };
}

function Bm(e, t = jm, n = 720) {
    return Rm(e.id, e.rows[0]?.length || 1, e.rows.length || 1, t, n);
}

function Vm(e, t, n, r, i, a) {
    let o = vl[t.id], s = o ? Fm(o) : null;
    s && e.drawImage(s, -n, -r, i, a);
}

function Hm(e, t, n, r, i, a, o, s) {
    if (t.id !== `bay-town` || !a || !(`naturalWidth` in a)) return;
    let c = a, l = t.rows[0]?.length ?? 0, u = t.rows.length;
    if (!l || !u || !c.naturalWidth || !c.naturalHeight) return;
    let d = c.naturalWidth / l, f = c.naturalHeight / u;
    for (let a = 0; a < u; a++) {
        let o = t.rows[a] ?? ``;
        for (let s = 0; s < o.length; s++) o[s] !== `H` || Sd(t.id, s, a) || e.drawImage(c, s * d, a * f, d, f, s * i - n, a * i - r, i, i);
    }
}

function J(e, t, n, r, i, a) {
    let o = Math.min(a, r / 2, i / 2);
    e.beginPath(), e.moveTo(t + o, n), e.arcTo(t + r, n, t + r, n + i, o), e.arcTo(t + r, n + i, t, n + i, o), 
    e.arcTo(t, n + i, t, n, o), e.arcTo(t, n, t + r, n, o), e.closePath();
}

function Um(e, t, n, r, i, a, o, s, c = 1) {
    let l = s ?? {
        x: 0,
        y: 0,
        rot: 0,
        sx: 1,
        sy: 1
    }, u = a / 110;
    e.save(), e.translate(r + l.x * u, i + l.y * u), e.rotate(l.rot), e.scale((o ? -1 : 1) * l.sx, l.sy), 
    e.globalAlpha = c;
    let d = n ? Fm(n) : null;
    e.imageSmoothingEnabled = !0, d ? e.drawImage(d, -a / 2, -a / 2, a, a) : t && up(e, t, -a / 2, -a / 2, a, !1), 
    e.restore();
}

function Wm(e, t, n, r, i) {
    for (let a of t.dust ?? []) {
        let t = Math.max(0, a.life / a.max);
        if (e.globalAlpha = t * (a.kind === `ripple` ? .92 : .9), a.kind === `ripple`) {
            let o = a.x * i - n, s = a.y * i - r;
            e.strokeStyle = `rgba(255, 255, 255, 0.98)`, e.lineWidth = 4.2, e.beginPath(), e.ellipse(o, s, 18 + (1 - t) * 16, 8 + (1 - t) * 6, 0, 0, Math.PI * 2), 
            e.stroke(), e.strokeStyle = `rgba(120, 196, 230, 0.98)`, e.lineWidth = 2.4, e.beginPath(), 
            e.ellipse(o, s, 11 + (1 - t) * 8, 5 + (1 - t) * 3, 0, 0, Math.PI * 2), e.stroke(), 
            e.fillStyle = `rgba(236, 250, 255, 0.95)`, e.beginPath(), e.ellipse(o - 8, s - 7, 3.4, 4.6, 0, 0, Math.PI * 2), 
            e.ellipse(o + 7, s - 9, 2.8, 4.2, 0, 0, Math.PI * 2), e.fill();
            continue;
        }
        if(a.kind==='print'){
           bantuWorld44.tracks(e,a.x*i-n,a.y*i-r,i,t,a.face??0,a.foot);
           continue;
        }
        let o = a.kind === `leaf` || a.kind === `grass`, s = a.x * i - n, c = a.y * i - r;
        if (o) {
            let t = Math.max(3, i * .07);
            e.fillStyle = `#8fbf62`, e.beginPath(), e.ellipse(s, c, t, t * .42, .6, 0, Math.PI * 2), 
            e.fill();
        } else e.fillStyle = a.kind === `bridge` ? `#e6d3a1` : a.kind === `stone` ? `#d9d0c2` : `#e8d7b0`, 
        e.beginPath(), e.ellipse(s, c, 5, 2.8, 0, 0, Math.PI * 2), e.fill();
    }
    e.globalAlpha = 1;
}

function Gm(e, t, n, r) {
    let i = e.createRadialGradient(t, n, 1, t, n, r);
    i.addColorStop(0, `rgba(18, 28, 16, 0.72)`), i.addColorStop(.55, `rgba(18, 28, 16, 0.34)`), 
    i.addColorStop(1, `rgba(18, 28, 16, 0)`), e.save(), e.fillStyle = i, e.beginPath(), 
    e.ellipse(t, n, r, r * .36, 0, 0, Math.PI * 2), e.fill(), e.restore();
}

function Km(e, t, n, r, i) {
    let a = 4.5;
    e.fillStyle = K;
    for (let [o, s] of [ [ t + 11, n + 11 ], [ t + r - 11, n + 11 ], [ t + 11, n + i - 11 ], [ t + r - 11, n + i - 11 ] ]) e.beginPath(), 
    e.moveTo(o, s - a), e.lineTo(o + a, s), e.lineTo(o, s + a), e.lineTo(o - a, s), 
    e.closePath(), e.fill();
}

function qm(e) {
    return Tl(e.id);
}

function Jm(e) {
    return e.id === `mishu` ? `導` : e.heal || e.quiz ? `帖` : e.daycare ? `育` : e.forge ? `鑄` : e.shop ? `貨` : e.trainer ? `戰` : `◆`;
}

function Ym(e, t, n, r, i = jm, a = 720, o = 8) {
    let s = Math.max(1, i), c = Math.max(1, a);
    return {
        x: Math.max(o, Math.min(s - n - o, e)),
        y: Math.max(o, Math.min(c - r - o, t)),
        w: n,
        h: r
    };
}

function Xm(e, t, n = jm) {
    let r = e && n > 0 && n <= 800, i = r ? 42 : 58, a = r ? n - 70 : e ? n - 286 : n - 78, o = t + i + 16;
    return {
        cx: a,
        cy: o,
        radius: i,
        x: a - i - 10,
        y: o - i - 10,
        w: (i + 10) * 2,
        h: (i + 10) * 2 + 36
    };
}

function Zm(e, t, n, r = 40) {
    let i = e - r * .55, a = e + r * .55, o = t - r * 1.35, s = t + r * .45;
    return a >= n.x && i <= n.x + n.w && s >= n.y && o <= n.y + n.h ? .16 : 1;
}

function Qm(e, t, n, r, i = `◆`, a = 1, o = !1) {
    e.save(), e.globalAlpha = a, e.font = `700 15px ` + q;
    let s = i !== `◆` || o, c = Math.ceil(e.measureText(t).width) + (s ? 40 : 28), l = zm(e), u = Ym(n - c / 2, r, c, 24, l.w, l.h).x;
    r = Math.max(8, r), e.shadowColor = `rgba(20, 16, 10, 0.35)`, e.shadowBlur = 8, 
    e.shadowOffsetY = 2, J(e, u, r, c, 24, o ? 12 : 4), e.fillStyle = o ? `rgba(18, 42, 36, 0.94)` : `rgba(42, 28, 16, 0.94)`, 
    e.fill(), e.shadowColor = `transparent`, e.strokeStyle = `#8a6232`, e.lineWidth = 2, 
    e.stroke(), J(e, u + 2, r + 2, c - 4, 20, 6), e.strokeStyle = K, e.lineWidth = 1, 
    e.stroke(), s ? (J(e, u + 5, r + 4, 16, 16, 4), e.fillStyle = `#3d2a18`, e.fill(), 
    e.strokeStyle = K, e.lineWidth = 1, e.stroke(), e.fillStyle = K, e.font = `700 12px ` + q, 
    e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(i, u + 13, r + 13), 
    e.fillStyle = `#f6edd8`, e.font = `700 15px ` + q, e.textAlign = `left`, e.fillText(t, u + 26, r + 12 + 1)) : (e.fillStyle = `#f6edd8`, 
    e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(`◆ ` + t, u + c / 2, r + 12 + 1)), 
    e.restore();
}

var $m = {
    down: 0,
    left: 1,
    right: 2,
    up: 3
};

function eh(e, t, n, r, i, a, o, s, c, l = 0, u = 999, d = 0) {
    let f = Fm(t), p = i * 1.92, m = mm(t), h = gm(i, m), g = l > 0 ? Math.sin(Math.min(1, l) * Math.PI) * 2 : 0, _ = o ? 0 : Math.sin(d / 720) * 1.5, v = r + i * dm + g - _, y = n + i / 2;
    if (Gm(e, y, r + i * dm + 1, i * .34 * Go(o, s)), !f) return v - p * .72;
    let b = Wo(o, s, c, u), x = $m[a] ?? 0, ee = y - h.cell / 2, te = v - m.footY * h.px;
    return e.save(), e.imageSmoothingEnabled = !0, e.drawImage(f, b.col * 256, x * 256, 256, 256, ee, te, h.cell, h.cell), 
    b.mix > 0 && (e.globalAlpha = b.mix, e.drawImage(f, b.next * 256, x * 256, 256, 256, ee, te, h.cell, h.cell)), 
    e.restore(), te;
}

function th(e, t, n, r, i, a) {
    let o = Fm(t), s = mm(t), c = gm(i, s), l = Math.sin(a / 720) * 1.5, u = r + i * dm - l, d = n + i / 2;
    if (Gm(e, d, r + i * dm + 1, i * .34), !o) return u - c.head;
    let f = d - c.cell / 2, p = u - s.footY * c.px;
    return e.save(), e.imageSmoothingEnabled = !0, e.drawImage(o, f, p, c.cell, c.cell), 
    e.restore(), p;
}

function nh(e, t, n, r, i, a, o, s, c, l=0, u=999, d=c, f=false, p=0, m=0, h=1, g=0, hop=0, gain=1, f3Local=false) {
    const x=n+i/2,y=r+i*dm;
    Gm(e,x,y+1,i*.29*Go(o,s));
    return bantuWorld44.hero(e, Wl(t,jl[a]??0,0),t,x,y,i,a,o,s,d,f,p,{hop,settle:df(m),blocked:l,fallen:g,gain,f3Local});
}

function rh(e, t, n, r) {
    let i = n - e, a = r - t;
    return Math.abs(i) > Math.abs(a) ? i < 0 ? `left` : `right` : a < 0 ? `up` : `down`;
}

function ih(e, t, n, r, i) {
    let a = (t.timeMs ?? 0) / 1e3, o = t.region.rows[0]?.length ?? 0, s = t.region.rows.length;
    for (let c of t.region.exits) {
        let l = c.x * i - n + i / 2, u = c.y * i - r + i / 2, d = zm(e);
        if (l < -20 || u < -20 || l > d.w + 20 || u > d.h + 20) continue;
        let f = c.y <= 0 ? `up` : c.y >= s - 1 ? `down` : c.x <= 0 ? `left` : c.x >= o - 1 ? `right` : `down`, p = !!t.guideSouth && c.y >= s - 1, m = (p ? .85 : .55) + Math.sin(a * 3.2) * .25;
        e.save(), e.translate(l, u), f === `up` ? e.rotate(-Math.PI / 2) : f === `down` ? e.rotate(Math.PI / 2) : f === `left` && e.rotate(Math.PI), 
        e.globalAlpha = m, e.fillStyle = `#ffe7a0`, e.shadowColor = `rgba(255, 220, 120, 0.9)`, 
        e.shadowBlur = p ? 22 : 12, e.beginPath(), e.moveTo(10, 0), e.lineTo(-6, -8), e.lineTo(-2, 0), 
        e.lineTo(-6, 8), e.closePath(), e.fill(), e.restore();
    }
}

function ah(e, t, n = !1) {
    e.save(), e.font = `700 15px ` + q;
    let r = Math.ceil(e.measureText(t).width) + (n ? 40 : 28);
    return e.restore(), r;
}

function oh(e, t, n, r, i) {
    let a = Math.floor(n / i), o = Math.floor(r / i), s = zm(e), c = Math.ceil((n + s.w) / i), l = Math.ceil((r + s.h) / i), u = i / 32;
    for (let s = o; s < l; s++) {
        let o = t.rows[s];
        if (o) for (let t = a; t < c; t++) {
            let a = o[t];
            if (!a) continue;
            let c = t * i - n, l = s * i - r;
            e.fillStyle = Im(a, t, s), e.fillRect(c, l, i + .5, i + .5), (a === `g` || a === `.` || a === `r`) && (t * 13 + s * 7) % 11 == 0 && (e.fillStyle = `#3f7a38`, 
            e.fillRect(c + 8 * u, l + 18 * u, 4 * u, 8 * u), e.fillRect(c + 18 * u, l + 12 * u, 3 * u, 6 * u)), 
            a === `H` && (e.fillStyle = `#c46a4a`, e.fillRect(c, l, i, 8)), a === `t` && (e.fillStyle = `#2f6b3a`, 
            e.fillRect(c + 12 * u, l + 4 * u, 8 * u, 16 * u));
        }
    }
}

function sh(e) {
    return e.canvas.clientWidth > 0 && e.canvas.clientWidth <= 800 && e.canvas.clientHeight > e.canvas.clientWidth * .62;
}

function ch(e) {
    return e.endsWith(`%`) ? Number(e.slice(0, -1)) / 100 : e === `top` || e === `left` ? 0 : e === `bottom` || e === `right` ? 1 : .5;
}

function lh(e) {
    let t = e.canvas, n = t.getBoundingClientRect(), r = n.width || t.clientWidth || 1280, i = n.height || t.clientHeight || 720, a = t.width || 1280, o = t.height || 720, s = getComputedStyle(t), c = s.objectFit;
    if (c === `cover` || c === `contain`) {
        let e = c === `cover` ? Math.max(r / a, i / o) : Math.min(r / a, i / o), t = o * e, n = s.objectPosition.trim().split(/\s+/), l = ch(n.length > 1 ? n[1] : n[0] || `center`), u = (t - i) * l, d = Math.ceil((u + 58) / Math.max(e, .01));
        return Number.isFinite(d) ? d : 58;
    }
    let l = Math.ceil(58 / Math.max(i / o, .01));
    return Number.isFinite(l) ? l : 58;
}

function uh(e) {
    let t = e.canvas;
    return t.clientWidth > 0 && t.clientWidth <= 800 && typeof window < `u` && window.innerWidth <= 800 && window.innerHeight > window.innerWidth;
}

function dh(e, t) {
    let n = e.canvas.getBoundingClientRect(), r = n.height > 0 ? t / n.height : 1, i = typeof document < `u` ? document.querySelector(`#party`) : null;
    if (i instanceof HTMLElement) {
        let e = i.getBoundingClientRect();
        if (e.height > 0) return Math.ceil((e.bottom - n.top) * r) + 6;
    }
    return 112;
}

function fh(e, t) {
    let n = t.placeNote ?? Pm[t.kind] ?? ``, r = e.canvas.clientWidth > 0 && e.canvas.clientWidth <= 800, i = zm(e), a = uh(e), o = a ? 200 : 268, s = Ym(a ? 8 : r || sh(e) ? 214 : 18, a ? dh(e, i.h) : lh(e), o, 64, i.w, i.h), c = s.x, l = s.y;
    e.save(), J(e, c, l, o, 64, 12), e.fillStyle = Mm, e.fill(), e.strokeStyle = `#8a6232`, 
    e.lineWidth = 3, e.stroke(), J(e, c + 5, l + 5, o - 10, 54, 9), e.strokeStyle = K, 
    e.lineWidth = 1.5, e.stroke(), Km(e, c, l, o, 64), e.fillStyle = `#1f4d38`, e.beginPath(), 
    e.arc(c + 30, l + 32, 16, 0, Math.PI * 2), e.fill(), e.fillStyle = K, e.beginPath(), 
    e.moveTo(c + 30, l + 20), e.lineTo(c + 38, l + 36), e.lineTo(c + 22, l + 36), e.closePath(), 
    e.fill(), e.fillStyle = `#3d2a18`, e.font = a ? `700 18px ` + q : `700 22px ` + q, 
    e.textAlign = `left`, e.textBaseline = `alphabetic`, e.fillText(t.name, c + 56, l + 28), 
    e.font = a ? `600 12px ` + q : `600 13px ` + q, e.fillStyle = `#6b5336`, e.fillText(n, c + 56, l + 48), 
    e.restore();
}

function ph(e, t, n) {
    let r = Xm(sh(e), lh(e), zm(e).w), i = t.region.rows[0]?.length ?? 1, a = t.x >= i - 5 && t.y <= 4 || t.region.id === `bay-town`, o = a ? .62 : 1, s = a ? r.cx - r.radius * .2 : r.cx, c = r.radius * o, l = r.cy, u = t.camX ?? 0, d = t.camY ?? 0, f = t.x * n - u + n / 2, p = t.y * n - d + n * .55;
    e.save(), e.globalAlpha = Zm(f, p, r, n), e.beginPath(), e.arc(s, l, c + 6, 0, Math.PI * 2), 
    e.fillStyle = `#1c2822`, e.fill(), e.strokeStyle = K, e.lineWidth = 3, e.stroke(), 
    e.beginPath(), e.arc(s, l, c, 0, Math.PI * 2), e.clip();
    let m = _l[t.region.id] ? Fm(_l[t.region.id]) : null;
    if (m) e.drawImage(m, s - c, l - c, c * 2, c * 2); else {
        let n = t.region.rows[0]?.length ?? 1, r = t.region.rows.length || 1, i = c * 2 / n, a = c * 2 / r;
        for (let o = 0; o < r; o++) {
            let r = t.region.rows[o] ?? ``;
            for (let t = 0; t < n; t++) {
                let n = r[t];
                n && (e.fillStyle = Im(n, t, o), e.fillRect(s - c + t * i, l - c + o * a, Math.ceil(i), Math.ceil(a)));
            }
        }
    }
    if (t.guideSouth) {
        let n = t.region.rows[0]?.length ?? 1, r = t.region.rows.length || 1;
        for (let i of t.region.exits) {
            let t = s - c + (i.x + .5) / n * c * 2, a = l - c + (i.y + .5) / r * c * 2;
            e.fillStyle = `#ffe08a`, e.beginPath(), e.arc(t, a, 4, 0, Math.PI * 2), e.fill();
        }
    }
    for (let n = 0; n < t.region.rows.length; n++) {
        let r = t.region.rows[n] ?? ``;
        for (let i = 0; i < r.length; i++) {
            if (r[i] !== `H`) continue;
            let a = r.length, o = t.region.rows.length, u = s - c + (i + .5) / a * c * 2, d = l - c + (n + .5) / o * c * 2;
            e.fillStyle = `#c46a4a`, e.fillRect(u - 2, d - 2, 4, 4);
        }
    }
    let h = t.region.rows[0]?.length ?? 1, g = t.region.rows.length || 1, _ = s - c + (t.x + .5) / h * c * 2, v = l - c + (t.y + .5) / g * c * 2;
    if (e.fillStyle = `#ffe08a`, e.beginPath(), e.arc(_, v, 4, 0, Math.PI * 2), e.fill(), 
    t.region.id === `bay-town`) {
        let t = s - c + 25.5 / h * c * 2, n = l - c + 7.5 / g * c * 2;
        e.fillStyle = `#8ec6d8`, e.beginPath(), e.arc(t, n, 3.2, 0, Math.PI * 2), e.fill();
    }
    e.restore(), e.save(), e.globalAlpha = Zm(f, p, r, n), e.fillStyle = `#f6edd8`, 
    e.font = `600 13px ` + q, e.textAlign = `center`, e.fillText(`北`, s, l - c - 10), 
    e.fillText(`南`, s, l + c + 8), e.textAlign = `right`, e.fillText(`西`, s - c - 8, l + 4), 
    e.textAlign = `left`, e.fillText(`東`, s + c + 8, l + 4), e.textAlign = `center`;
    let y = `座標 ` + String(Math.round(t.x)).padStart(3, `0`) + `, ` + String(Math.round(t.y)).padStart(3, `0`);
    J(e, s - 62, l + c + 22, 124, 24, 8), e.fillStyle = `rgba(28, 40, 34, 0.88)`, e.fill(), 
    e.strokeStyle = K, e.lineWidth = 1.5, e.stroke(), e.fillStyle = `#f6edd8`, e.textBaseline = `middle`, 
    e.fillText(y, s, l + c + 35), e.restore();
}

function mh(e, t, n, r, i) {
    let a = (t.timeMs ?? t.frame * (1e3 / 60)) / 1e3, o = t.quality === `標準` ? 8 : 18;
    for (let t = 0; t < o; t++) {
        let n = zm(e), r = (t * 97 + a * 8) % (n.w + 40) - 20, i = (t * 53 + Math.sin(a * .35 + t) * 18 + a * 6) % (n.h + 30) - 10;
        e.globalAlpha = .18 + t % 3 * .06, e.fillStyle = t % 2 ? `#ffe7a8` : `#fff6d8`, 
        e.beginPath(), e.arc(r, i, 1.4 + t % 3 * .4, 0, Math.PI * 2), e.fill();
    }
    e.globalAlpha = 1;
    let s = t.grassBurst ?? 0;
    if (s > 0) {
        let a = t.x * i - n + i / 2, o = t.y * i - r + i * .78;
        for (let t = 0; t < 4; t++) {
            let n = (1 - s) * 14;
            e.globalAlpha = s * .78, e.fillStyle = t % 2 ? `#d8f27a` : `#f4ffc4`, e.beginPath(), 
            e.ellipse(a + Math.cos(t * 1.7) * (7 + n), o - 6 - n * .55 + Math.sin(t) * 3, 5.2, 2.2, t * .6, 0, Math.PI * 2), 
            e.fill();
        }
        e.globalAlpha = 1;
    }
}

function hh(e, t, n, r, i) {
    e.save(), e.font = `700 13px ` + q, e.textAlign = `center`;
    let a = Math.max(92, e.measureText(t).width + 18), o = Math.sin(i / 280) * 1.4, s = r - 28 + o;
    s < 8 && (s = r + 16);
    let c = Ym(n - a / 2, s, a, 36), l = c.x;
    s = c.y;
    let u = l + a / 2;
    J(e, l, s, a, 24, 10), e.fillStyle = `rgba(255, 248, 230, 0.94)`, e.fill(), e.strokeStyle = `#c4a15a`, 
    e.lineWidth = 1.6, e.stroke(), e.beginPath(), e.moveTo(u - 5, s + 24), e.lineTo(u, s + 30), 
    e.lineTo(u + 5, s + 24), e.closePath(), e.fillStyle = `rgba(255, 248, 230, 0.94)`, 
    e.fill(), e.fillStyle = `#5a3a1c`, e.fillText(t, u, s + 16), e.restore();
}

function gh(e, t) {
    t = bantuWorld44.sample(t,e.canvas);
    let n = zm(e), r = Bm(t.region, n.w, n.h), i = t.region.rows[0].length * r, a = t.region.rows.length * r, o = t.camX ?? Math.max(0, Math.min(Math.max(0, i - n.w), t.x * r - n.w / 2 + r / 2)), s = t.camY ?? Math.max(0, Math.min(Math.max(0, a - n.h), t.y * r - n.h / 2 + r / 2));
    e.imageSmoothingEnabled = t.quality !== `標準`, e.fillStyle = Ku(t.region.id), e.fillRect(0, 0, n.w, n.h);
    let c = _l[t.region.id], l = c ? Fm(c) : null;
    Sh(e, l, t.region.id, o, s, i, a, n.w, n.h), l ? e.drawImage(l, -o, -s, i, a) : oh(e, t.region, o, s, r), 
    xd(e, t.region, o, s, r, l, {
        x: t.x,
        y: t.y
    });
    let u = !!t.walking, d = [ {
        x: t.x,
        y: t.y,
        dir: t.dir,
        walking: u
    }, ...(t.others ?? []).map(e => ({
        x: e.x,
        y: e.y,
        dir: e.dir,
        walking: !0
    })) ];
    t.follower && !t.riding && d.push({
        x: t.followX ?? t.x,
        y: t.followY ?? t.y,
        dir: t.followDir ?? t.dir,
        walking: t.followWalking ?? u
    }), om(e, t.region, o, s, r, t.timeMs ?? t.frame * (1e3 / 60), t.fxMode ?? `標準特效`, l, l?.naturalWidth ?? 0, l?.naturalHeight ?? 0, d), 
    mh(e, t, o, s, r), Wm(e, t, o, s, r), ih(e, t, o, s, r);
    let f = t.timeMs ?? 0, p = t.walkPhase ?? 0;
    t.face;
    let m = t.walkStride ?? 0, h = t.idleMs ?? 999, g = [], _ = !!t.talkNpc;
    for (let [n, i] of t.region.npcs.entries()) {
        let a = i.x * r - o, c = i.y * r - s, l = !!t.nearNpc && Pf(t.x, t.y, i.x, i.y, t.dir), u = t.x + (t.dir === `right` ? 1 : t.dir === `left` ? -1 : 0), d = t.y + (t.dir === `down` ? 1 : t.dir === `up` ? -1 : 0), p = Math.abs(i.x - u) < .6 && Math.abs(i.y - d) < .6, m = t.talkNpc === i.id, h = m || p, _ = bl[i.id], v = h ? rh(i.x, i.y, t.x, t.y) : `down`;
        Gm(e, a + r / 2, c + r * .92, r * .32);
        let y = npcActor45(e,i.id,a,c,r,v,f+n*180,t.npcMinute,h) ?? N44.drawNpc(e, i.id, _ && Fm(_), a, c, r, v, f+n*180, t.npcMinute, h) ?? (_ ? eh(e, _, a, c, r, v, !1, 0, 0, 0, 999, f + n * 180) : th(e, qm(i), a, c, r, f + n * 180));
        g.push({
            id: i.id,
            text: N44.tag(i.id,i.name,t.npcMinute,l || p),
            mark: Jm(i),
            cx: a + r / 2,
            head: y,
            w: ah(e,N44.tag(i.id,i.name,t.npcMinute,l || p),Jm(i) !== `◆`),
            keep: m && t.talkNpc === i.id,
            faceW: r * .92,
            faceH: r * 1.05
        });
        let b = Gf(t.region, Math.round(t.x), Math.round(t.y), t.dir, t.tiles);
        b?.kind === `npc` && b.npc.id === i.id && (l || p) && !m && hh(e, Wf(b, !!t.touchUi, t.interactKey ?? `空白鍵`), a + r / 2, y - 52, f);
    }
    for (let n of t.region.signs) {
        if (!t.nearNpc || !Pf(t.x, t.y, n.x, n.y, t.dir)) continue;
        let i = n.x * r - o + r / 2, a = n.y * r - s;
        hh(e, Nf(``, !!t.touchUi, !0, t.interactKey ?? `空白鍵`), i, a - 28, f);
    }
    let v = t.x * r - o, y = t.y * r - s;
    for (let n of t.others ?? []) {
        let i = n.x * r - o, a = n.y * r - s;
        n.dir;
        let c = nh(e, Lc(kc), i, a, r, n.dir, n.walking, n.phase, m, 0, 999, n.parity, !!n.running, f);
        g.push({
            id: `other-` + n.name,
            text: n.name,
            mark: `◆`,
            cx: i + r / 2,
            head: c,
            w: ah(e, n.name),
            keep: !1,
            faceW: r * .92,
            faceH: r * 1.05
        });
    }
    let b = (t.followX ?? t.x) * r - o, x = (t.followY ?? t.y) * r - s;
    let v44Seat=null,v44Front=null;
    if(t.follower&&t.riding){
        v44Seat=bantuWorld44.buddy(e,t,v,y,r,Gm,true);
        if(!v44Seat){
          const z=oa(t.dir,r,r*1.88,0);
          Gm(e,v+r/2,y+z.ground,r*.53);
          Um(e,t.follower,t.followerUrl,v+r/2,y+z.mountCy,r*1.88,!aa(t.dir));
          v44Seat={sx:v+r/2+z.seatX,sy:y+z.seatY};
        }
    }else if(t.follower){
        const s=t.tiredFollow?0:t.followerHappy??0,c=s>0?Math.sin(Math.min(1,s)*Math.PI)*10:0;
        const pet=()=>{
          if(t.followerTrait||t.followerTypes)sr(e,rr(t.followerTypes??[],t.followerTrait),b+r/2,x+r*.45,f,t.followerId??1);
          if(!bantuWorld44.buddy(e,t,b,x,r,Gm)){
            Gm(e,b+r/2,x+r*.94,r*.28);
            Um(e,t.follower,t.followerUrl,b+r/2,x+r*.58-c,r*.82,(t.followDir??t.dir)==='left',t.followerPose,t.tiredFollow?.64:1);
          }
        };
        if(x>y+r*.17)v44Front=pet;else pet();
        e.globalAlpha = 1, t.tiredFollow && g.push({
            id: `tired`,
            text: `疲憊`,
            mark: `◆`,
            cx: b + r / 2,
            head: x - 8,
            w: ah(e, `疲憊`),
            keep: !1
        }), s > 0 && (e.save(), e.globalAlpha = Math.min(1, s), J(e, b + r / 2 - 28, x - 18 - c, 56, 24, 10), 
        e.fillStyle = `rgba(255, 244, 230, 0.94)`, e.fill(), e.strokeStyle = `#c47a8a`, 
        e.lineWidth = 1.5, e.stroke(), e.fillStyle = `#a33d58`, e.font = `700 14px ` + q, 
        e.textAlign = `center`, e.fillText(s > .5 ? `開心` : `♪`, b + r / 2, x - 2 - c), e.restore());
    }
    if (t.riding) {
        um(e, t.region, o, s, r, f, t.fxMode ?? `標準特效`, d, l, l?.naturalWidth ?? 0, l?.naturalHeight ?? 0), 
        Vm(e, t.region, o, s, i, a), Hm(e, t.region, o, s, r, l, i, a), Cd(e, t.region, o, s, r, l, {
            x: t.x,
            y: t.y
        }), Fp(e, t.region, o, s, r, f, t.fxMode ?? `標準特效`);
        const n=Lc(t.appearance??kc),h={head:r*bantuWorld44.HEIGHT};
        const ne=Math.max(0,Math.min(1,t.rideLift??1)),ee=v44Seat?.sx??v+r*.5,te=v44Seat?.sy??y+r*.4;
        const C=y+r*dm+(te+r*.32-y-r*dm)*ne;
        e.save(); e.fillStyle="#795231";e.beginPath();e.ellipse(ee,te,r*.18,r*.064,0,0,Math.PI*2);e.fill();e.restore();
        bantuWorld44.hero(e,Wl(n,jl[t.dir]??0,0),n,ee,C,r,t.dir,false,0,0,false,f,{mounted:ne>.42,f3Local:true});
        t.sprinting && (e.save(), e.font = `700 16px ` + q, e.textAlign = `center`, e.fillStyle = `rgba(28, 32, 28, 0.78)`, 
        J(e, ee - 28, C - h.head - 28, 56, 22, 8), e.fill(), e.fillStyle = `#fff6d8`, e.fillText(`衝刺`, ee, C - h.head - 12), 
        e.restore());
        let ie = C - h.head;
        g.push({
            id: `player`,
            text: t.playerName || `旅人`,
            mark: `◆`,
            cx: ee,
            head: ie,
            w: ah(e, t.playerName || `旅人`),
            keep: !0,
            faceW: r * .98,
            faceH: r * 1.12
        });
    } else {
        let n = nh(e, Lc(t.appearance ?? kc), v, y, r, t.dir, t.v44Move>.01, (t.v44HeroPhase*2)%1, m, t.blocked ?? 0, h, Math.floor(t.v44HeroPhase*2)%2, !!t.running, f, t.settle ?? 0, t.turnBlend ?? 1, t.fallen ?? 0, t.interactHop ?? 0, t.v44Move,true); if(v44Front) v44Front();
        um(e, t.region, o, s, r, f, t.fxMode ?? `標準特效`, d, l, l?.naturalWidth ?? 0, l?.naturalHeight ?? 0), 
        Vm(e, t.region, o, s, i, a), Hm(e, t.region, o, s, r, l, i, a), Cd(e, t.region, o, s, r, l, {
            x: t.x,
            y: t.y
        }), Fp(e, t.region, o, s, r, f, t.fxMode ?? `標準特效`), g.push({
            id: `player`,
            text: t.playerName || `旅人`,
            mark: `旅`,
            cx: v + r / 2,
            head: n,
            w: ah(e, t.playerName || `旅人`, !0),
            keep: !0,
            faceW: r * .98,
            faceH: r * 1.12
        }), (t.bang ?? 0) > 0 && (e.save(), e.globalAlpha = Math.min(1, t.bang ?? 0), e.fillStyle = `#fff6d2`, 
        e.strokeStyle = `#8a6232`, e.lineWidth = 4, e.font = `700 42px ` + q, e.textAlign = `center`, 
        e.strokeText(`！`, v + r / 2, n - 18), e.fillText(`！`, v + r / 2, n - 18), e.restore());
    }
    bantuWorld44.sky(e,t,o,s,r); let ee = bm(g, n.w, n.h, _);
    for (let t of ee) {
        let n = g.find(e => e.id === t.id);
        n && Qm(e, n.text, t.x + t.w / 2, t.y, n.mark, t.alpha, n.id === `player`);
    }
    fh(e, t.region), ph(e, t, r), (t.fade ?? 0) > .01 && (e.fillStyle = `rgba(28, 36, 28, ${Math.min(.72, t.fade ?? 0)})`, 
    e.fillRect(0, 0, n.w, n.h));
    let te = (uh(e) ? dh(e, n.h) : lh(e)) + 64;
    if (t.exitHint) {
        e.save(), e.font = `700 18px ` + q, e.textAlign = `center`, e.fillStyle = `rgba(28, 32, 28, 0.82)`;
        let r = Math.max(te + 40, 108);
        J(e, n.w / 2 - 150, r, 300, 32, 12), e.fill(), e.fillStyle = `#f6edd8`, e.fillText(t.exitHint, n.w / 2, r + 22), 
        e.restore();
    }
    if (t.dangerHint && (e.save(), e.font = `700 16px ` + q, e.textAlign = `left`, e.fillStyle = `rgba(72, 36, 18, 0.88)`, 
    J(e, 16, n.h - 168, 360, 32, 10), e.fill(), e.fillStyle = `#ffe7c2`, e.fillText(t.dangerHint, 28, n.h - 146), 
    e.restore()), t.navPin) {
        e.save(), e.font = `700 15px ` + q, e.textAlign = `left`, e.fillStyle = `rgba(28, 40, 34, 0.86)`;
        let n = te + 8;
        J(e, 16, n, 280, 28, 8), e.fill(), e.fillStyle = `#f6edd8`, e.fillText(t.navPin, 26, n + 19), 
        e.restore();
    }
    t.banner && (e.save(), e.font = `700 36px ` + q, e.textAlign = `center`, e.fillStyle = `rgba(28, 32, 28, 0.78)`, 
    J(e, n.w / 2 - 220, 86, 440, 58, 14), e.fill(), e.strokeStyle = K, e.lineWidth = 2, 
    e.stroke(), e.fillStyle = `#f6edd8`, e.fillText(t.banner, n.w / 2, 124), e.restore());
}

function _h(e, t, n, r, i, a) {
    let o = (r - 21) / 8, s = Math.max(0, Math.min(1, a)) * 8;
    for (let r = 0; r < 8; r++) {
        let c = t + r * (o + 3);
        J(e, c, n, o, i, 3), e.fillStyle = `#d9cbb0`, e.fill();
        let l = Math.max(0, Math.min(1, s - r));
        l > 0 && (e.save(), e.beginPath(), e.rect(c, n, o * l, i), e.clip(), J(e, c, n, o, i, 3), 
        e.fillStyle = a < .2 ? `#c45a3a` : a <= .5 ? `#d7a441` : `#3faf62`, e.fill(), e.restore());
    }
}

function vh(e, t, n, r, i, a) {
    let o = a ? 118 : 108;
    e.save(), e.shadowColor = `rgba(28, 18, 8, 0.28)`, e.shadowBlur = 16, e.shadowOffsetY = 4, 
    J(e, t, n, 392, o, 16);
    let s = e.createLinearGradient(t, n, t, n + o);
    a ? (s.addColorStop(0, `rgba(255, 248, 230, 0.96)`), s.addColorStop(1, `rgba(236, 220, 186, 0.94)`)) : (s.addColorStop(0, r.dim ? `rgba(36, 64, 50, 0.9)` : `rgba(28, 58, 44, 0.96)`), 
    s.addColorStop(1, r.dim ? `rgba(22, 42, 34, 0.9)` : `rgba(16, 36, 28, 0.96)`)), 
    e.fillStyle = s, e.fill(), e.shadowColor = `transparent`, e.strokeStyle = r.focus ? `#ffe08a` : `#8a6232`, 
    e.lineWidth = r.focus ? 5 : 3, e.stroke(), r.focus && (e.fillStyle = `#8a4b12`, 
    e.font = `700 14px ` + q, e.textAlign = `right`, e.fillText(`行動中`, t + 392 - 16, n + 18)), 
    J(e, t + 5, n + 5, 382, o - 10, 12), e.strokeStyle = K, e.lineWidth = 1.5, e.stroke(), 
    Km(e, t, n, 392, o);
    let c = a ? `#3d2a18` : `#fff8e8`;
    e.fillStyle = `#1f4d38`, e.beginPath(), e.arc(t + 46, n + 48, 30, 0, Math.PI * 2), 
    e.fill(), e.strokeStyle = K, e.lineWidth = 2, e.stroke(), e.save(), e.beginPath(), 
    e.arc(t + 46, n + 48, 27, 0, Math.PI * 2), e.clip(), Um(e, r.spec, r.imageUrl, t + 46, n + 50, 62, !1), 
    e.restore(), e.fillStyle = c, e.font = `700 20px ` + q, e.textAlign = `left`, e.textBaseline = `alphabetic`, 
    e.fillText(r.name, t + 88, n + 28), e.font = `700 17px ` + q, e.fillText(`等級 ` + r.level, t + 250, n + 28);
    let l = Math.max(1, Math.min(3, r.stars ?? 1));
    e.fillStyle = K, e.font = `700 16px ` + q, e.fillText(`行動星 ` + `★`.repeat(l), t + 88, n + 48);
    let u = (r.typeName ?? ``).split(`、`).filter(Boolean), d = t + 188;
    for (let t of u) {
        e.font = `600 15px ` + q;
        let i = e.measureText(t).width + 16;
        J(e, d, n + 36, i, 20, 10), e.fillStyle = r.typeColor ?? `#3f8f4e`, e.fill(), e.fillStyle = `#fffaf0`, 
        e.fillText(t, d + 8, n + 51), d += i + 6;
    }
    e.fillStyle = c, e.font = `700 17px ` + q, e.fillText(i, t + 88, n + 80);
    let f = r.max > 0 ? Math.max(0, Math.min(1, r.hp / r.max)) : 0, p = id(r.hp, r.max);
    p && (e.save(), e.globalAlpha = .45 + Math.sin((r.hp + r.level) * .2) * .1, e.strokeStyle = `#ff8a70`, 
    e.lineWidth = 3, J(e, t + 124, n + 64, 198, 20, 6), e.stroke(), e.restore()), _h(e, t + 128, n + 68, 118, 12, f);
    let m = Math.max(0, Math.round(r.hp)) + `／` + r.max, h = t + 392 - 128 - 8, g = 18;
    for (e.font = `700 ` + g + `px Cubic11, "WenQuanYi Micro Hei", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`; g > 13 && e.measureText(m).width > 118; ) --g, 
    e.font = `700 ` + g + `px Cubic11, "WenQuanYi Micro Hei", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    if (J(e, h, n + 60, 128, 28, 8), e.fillStyle = a ? `rgba(255, 250, 236, 0.98)` : `rgba(8, 16, 14, 0.96)`, 
    e.fill(), e.strokeStyle = a ? `#4a2c16` : `#f0d48a`, e.lineWidth = 2, e.stroke(), 
    e.fillStyle = a ? `#1a1008` : `#fffdf4`, e.textAlign = `center`, e.fillText(m, h + 64, n + 80), 
    e.textAlign = `left`, p && (e.fillStyle = `#c44536`, e.font = `700 16px ` + q, e.fillText(`疲憊`, t + 228, n + 80)), 
    r.status) {
        let i = r.status === `burn` ? [ `燃`, `#d4653a` ] : r.status === `poison` ? [ `毒`, `#7a4ea3` ] : [ `寒`, `#4f8fb8` ];
        J(e, t + 88, n + 86, 28, 18, 8), e.fillStyle = i[1], e.fill(), e.fillStyle = `#fffaf0`, 
        e.font = `700 14px ` + q, e.fillText(i[0], t + 96, n + 99);
    }
    if (a && r.expNext && r.expNext > 0) {
        e.fillStyle = c, e.font = `600 15px ` + q, e.fillText(`經驗`, t + 124, n + 102);
        let i = Math.max(0, Math.min(1, (r.shownExp ?? r.exp ?? 0) / r.expNext));
        J(e, t + 168, n + 92, 150, 8, 4), e.fillStyle = `#d9cbb0`, e.fill(), J(e, t + 168, n + 92, Math.max(8, 150 * i), 8, 4), 
        e.fillStyle = `#3a6ea5`, e.fill();
    }
    if (!a && r.wild) {
        let r = `野生`;
        e.font = `700 13px ` + q;
        let i = e.measureText(r).width + 16;
        J(e, t + 10, n - 12, i, 22, 11), e.fillStyle = `#1d4a38`, e.fill(), e.strokeStyle = K, 
        e.lineWidth = 1.6, e.stroke(), e.fillStyle = `#f6edd8`, e.textAlign = `center`, 
        e.fillText(r, t + 10 + i / 2, n + 4);
    }
    e.restore();
}

function yh(e, t, n, r, i) {
    if (!t || t.show === !1) return;
    let a = t.typeColor ?? `#f4efe4`, o = i ? 22 : 14;
    for (let t = 0; t < o; t++) {
        let o = r * 1.56 + t * .7, s = 92 + t % 4 * 12 + Math.sin(r * 3 + t) * 10, c = n.x + Math.cos(o) * s, l = n.y + Math.sin(o * 1.3) * s * .55;
        e.globalAlpha = .38 + t % 3 * .16, e.fillStyle = t % 2 ? `#fff6d2` : a, e.beginPath(), 
        e.arc(c, l, i ? 7.2 : 4.6, 0, Math.PI * 2), e.fill();
    }
    e.globalAlpha = 1;
}

function bh(e, t, n, r, i, a, o) {
    e.save(), e.translate(t, n), e.scale(1, i / r);
    let s = e.createRadialGradient(0, 0, r * .04, 0, 0, r);
    s.addColorStop(0, a), s.addColorStop(.38, o), s.addColorStop(.72, `rgba(70, 96, 52, 0.04)`), 
    s.addColorStop(1, `rgba(255, 255, 255, 0)`), e.fillStyle = s, e.beginPath(), e.arc(0, 0, r, 0, Math.PI * 2), 
    e.fill(), e.restore(), Gm(e, t, n + 6, r * .36);
}

function xh(e, t, n, r, i, a, o, s, c, l, u, d) {
    e.save(), e.translate(u ? o + c : o, d ? s + l : s), e.scale(u ? -1 : 1, d ? -1 : 1), 
    e.drawImage(t, n, r, i, a, 0, 0, c, l), e.restore();
}

function Sh(e, t, n, r, i, a, o, s, c) {
    let l = Gu(s, c);
    if (e.fillStyle = Ku(n), e.fillRect(-r - l, -i - l, a + l * 2, o + l * 2), !t || !(`naturalWidth` in t)) return;
    let u = t, d = Math.max(1, u.naturalWidth), f = Math.max(1, u.naturalHeight), p = Math.max(16, Math.round(d * .045)), m = Math.max(16, Math.round(f * .05)), h = Math.max(16, p / d * a), g = Math.max(16, m / f * o);
    for (let t = 0, n = 0; t < l; t += h, n++) {
        let s = n % 2 == 0;
        xh(e, u, 0, 0, p, f, -r - t - h, -i, h, o, s, !1), xh(e, u, d - p, 0, p, f, -r + a + t, -i, h, o, s, !1);
    }
    for (let t = 0, n = 0; t < l; t += g, n++) {
        let s = n % 2 == 0;
        xh(e, u, 0, 0, d, m, -r, -i - t - g, a, g, !1, s), xh(e, u, 0, f - m, d, m, -r, -i + o + t, a, g, !1, s);
    }
    let _ = [ [ 0, 0, -r, -i, -1, -1 ], [ d - p, 0, -r + a, -i, 1, -1 ], [ 0, f - m, -r, -i + o, -1, 1 ], [ d - p, f - m, -r + a, -i + o, 1, 1 ] ];
    for (let [t, n, r, i, a, o] of _) for (let s = 0, c = 0; s < l; s += h, c++) for (let d = 0, f = 0; d < l; d += g, 
    f++) xh(e, u, t, n, p, m, a < 0 ? r - s - h : r + s, o < 0 ? i - d - g : i + d, h, g, c % 2 == 0, f % 2 == 0);
    Ch(e, n, r, i, a, o, l);
}

function Ch(e, t, n, r, i, a, o) {
    if (t === `cave-ore`) {
        let t = e.createRadialGradient(-n + i / 2, -r + a / 2, Math.min(i, a) * .28, -n + i / 2, -r + a / 2, Math.max(i, a) * .72);
        t.addColorStop(0, `rgba(12, 10, 8, 0)`), t.addColorStop(1, `rgba(12, 10, 8, 0.72)`), 
        e.fillStyle = t, e.fillRect(-n - o, -r - o, i + o * 2, a + o * 2), e.strokeStyle = `rgba(48, 42, 36, 0.9)`, 
        e.lineWidth = 18, e.strokeRect(-n - 8, -r - 8, i + 16, a + 16);
    } else if (t === `field-route`) {
        e.fillStyle = `#3d7ea0`, e.fillRect(-n + i * .58, -r - o, i * .08, o), e.fillStyle = `rgba(70, 130, 160, 0.55)`, 
        e.fillRect(-n + i * .595, -r - o, i * .05, o + 12);
        let t = -n + i * .55, s = i * .12, c = -r + a - 36, l = e.createLinearGradient(0, c, 0, c + o + 48);
        l.addColorStop(0, `rgba(63, 112, 52, 0)`), l.addColorStop(.28, `rgba(55, 98, 46, 0.82)`), 
        l.addColorStop(1, `#356432`), e.fillStyle = l, e.beginPath(), e.moveTo(t, c + 18), 
        e.quadraticCurveTo(t + s * .2, c - 6, t + s * .45, c + 8), e.quadraticCurveTo(t + s * .72, c + 22, t + s, c + 4), 
        e.lineTo(t + s, c + o + 48), e.lineTo(t, c + o + 48), e.closePath(), e.fill();
    }
}

function wh(e, t, n) {
    Eh(e, t, n, jm, 720);
}

function Th(e, t, n, r, i, a) {
    e.imageSmoothingEnabled = !0, e.fillStyle = n, e.fillRect(0, 0, i, a);
    let o = Fm(t);
    o && e.drawImage(o, r.x, r.y, r.w, r.h);
}

function Eh(e, t, n, r, i) {
    e.imageSmoothingEnabled = !0;
    let a = Fm(t);
    if (!a) {
        e.fillStyle = n, e.fillRect(0, 0, r, i);
        return;
    }
    let o = Math.max(r / a.width, i / a.height), s = a.width * o, c = a.height * o;
    e.drawImage(a, (r - s) / 2, 0, s, c);
}

function Dh(e) {
    return e.width > 0 && e.height > e.width * 1.05;
}

function Oh(e) {
    let t = e.getBoundingClientRect(), n = t.height > 0 ? e.height / t.height : 1, r = e.height;
    for (let e of [ `log`, `panel` ]) {
        let i = document.getElementById(e);
        if (!i) continue;
        let a = getComputedStyle(i);
        if (a.display === `none` || a.visibility === `hidden`) continue;
        let o = i.getBoundingClientRect();
        o.height < 8 || (r = Math.min(r, (o.top - t.top) * n));
    }
    return Math.max(220, r - 8);
}

function kh(e) {
    let t = e.getBoundingClientRect(), n = t.height > 0 ? e.height / t.height : 1, r = 46;
    for (let e of [ `speeddock`, `party` ]) {
        let i = document.getElementById(e);
        if (!i || i.hidden) continue;
        let a = getComputedStyle(i);
        if (a.display === `none` || a.visibility === `hidden`) continue;
        let o = i.getBoundingClientRect();
        o.height < 8 || (r = Math.max(r, (o.bottom - t.top) * n + 6));
    }
    return r;
}

function Ah(e, t = `valley`, n) {
    if (bantuCombat44.engaged(e)) return bantuCombat44.layout(e,t);
    let r = jh(e), i = n ? Fm(n) : null;
    return Mh(r, t, r.portrait ? Om(e.width, e.height, i?.naturalWidth || 1536, i?.naturalHeight || 864, r.stageTop, r.stageBottom, wm(t)) : Dm(r.w, r.h)), 
    {
        you: r.you,
        foe: r.foe
    };
}

function jh(e) {
    if (!Dh(e)) {
        let e = typeof document < `u` ? document.getElementById(`panel`) : null, t = xm(jm, 720, e && e.getBoundingClientRect().height > 8 ? e.getBoundingClientRect().height : 220);
        return {
            ...t,
            safe: t.controlsTop
        };
    }
    let t = e.width, n = e.height, r = Oh(e);
    return {
        ...Sm(t, n, r, kh(e)),
        safe: r
    };
}

function Mh(e, t, n) {
    if (e.portrait) {
        let t = (t, n) => {
            let r = n * .5;
            t.x = Math.max(r + 6, Math.min(e.w - r - 6, t.x));
            let i = e.stageTop + n * .42, a = e.stageBottom - n * .46;
            t.y = Math.max(i, Math.min(a, t.y));
        };
        return t(e.you, e.youSize), t(e.foe, e.foeSize), e;
    }
    let r = wm(t), i = Tm(r.you, n), a = Tm(r.foe, n);
    return e.you = km(i, e.youSize, .44), e.foe = km(a, e.foeSize, .44), e;
}

function Nh(e, t, n, r, i, a, o) {
    r === 1 ? vh(e, t, n, i, a, o) : (e.save(), e.translate(t, n), e.scale(r, r), vh(e, 0, 0, i, a, o), 
    e.restore());
}

function Ph(e, t, n, r, i) {
    let a = An(e.speciesId ?? 1, e.types ?? []), o = id(e.hp, e.max), s = o ? t * .62 : t, c = e.bodyArchetype && e.traitProfile ? ir(e.bodyArchetype, e.traitProfile, s, n) : {
        ...jn(a, s, n),
        shadow: 1
    }, l = i ? 1 : .28, u = e.pose ?? {
        x: 0,
        y: 0,
        rot: 0,
        sx: 1,
        sy: 1
    }, d = r === 0 ? .04 : -.04, f = o ? 14 : 0;
    return {
        x: u.x + c.x * l,
        y: u.y + c.y * l + f,
        rot: u.rot + c.rot * l + d + (o ? r === 0 ? .05 : -.05 : 0),
        sx: u.sx * (1 + (c.sx - 1) * l),
        sy: u.sy * (1 + (c.sy - 1) * l) * (o ? .97 : 1),
        shadow: c.shadow
    };
}

function Fh(e, t, n) {
    if (bantuCombat44.engaged(e)) return bantuCombat44.starAt(e,t,n);
    let r = jh(e), i = r.cardScale, a = e => t >= e.x + 88 * i && t <= e.x + 190 * i && n >= e.y + 32 * i && n <= e.y + 54 * i;
    return r.portrait ? a(r.foeCard) ? `foe` : a(r.youCard) ? `you` : null : a({
        x: r.foeCard.x,
        y: r.foeCard.y
    }) ? `foe` : a(r.youCard) ? `you` : null;
}

function Ih(e, t, n, r, i, a) {
    let o = Math.floor(i / 4e4 % 4);
    if (t === `cave`) e.fillStyle = `rgba(18, 28, 34, 0.18)`, e.fillRect(0, 0, n, r); else if (t === `town`) e.fillStyle = o >= 3 ? `rgba(28, 36, 64, 0.16)` : `rgba(255, 214, 150, 0.10)`, 
    e.fillRect(0, 0, n, r); else if (t === `field`) {
        e.fillStyle = o === 2 ? `rgba(214, 120, 64, 0.10)` : `rgba(255, 236, 170, 0.08)`, 
        e.fillRect(0, 0, n, r), e.fillStyle = `rgba(212, 176, 74, 0.16)`;
        for (let t = 0; t < 7; t++) e.fillRect(36 + t * 28, r * .72, 4, 28);
        e.fillStyle = `rgba(90, 150, 170, 0.18)`, e.fillRect(n * .18, r * .78, n * .22, 8), 
        e.fillStyle = `rgba(120, 84, 48, 0.2)`, e.fillRect(n * .46, r * .8, n * .16, 10);
    } else e.fillStyle = `rgba(120, 190, 220, 0.08)`, e.fillRect(0, 0, n, r);
    if (!a) return;
    let s = t === `cave` ? 10 : 8;
    for (let a = 0; a < s; a++) {
        let o = (i / (t === `cave` ? 48 : 36) + a * 37) % (n + 40), s = t === `field` || t === `town` ? o - 20 : 40 + (a * 97 + i / 30) % (n - 80), c = t === `cave` ? 80 + (a * 53 + i / 40) % (r * .42) : 36 + (a * 41 + i / 28) % (r * .28);
        e.globalAlpha = .22, t === `cave` ? (e.fillStyle = a % 2 ? `#d7f4ff` : `#cbb892`, 
        e.beginPath(), e.arc(s, c, a % 3 == 0 ? 2.2 : 1.3, 0, Math.PI * 2), e.fill()) : t === `town` ? (e.fillStyle = `#f3d7a4`, 
        e.beginPath(), e.arc(s, c, 1.6, 0, Math.PI * 2), e.fill()) : t === `lake` ? (e.strokeStyle = `rgba(210, 240, 255, 0.55)`, 
        e.beginPath(), e.ellipse(s, r * .62, 10, 3, 0, 0, Math.PI * 2), e.stroke()) : (e.fillStyle = a % 2 ? `#c4a574` : `#8fbf62`, 
        e.beginPath(), e.ellipse(s, c, 5, 2.2, o * .02, 0, Math.PI * 2), e.fill());
    }
    e.globalAlpha = 1;
}

function Lh(e, t, n, r) {
    e.save();
    for (let i = 0; i < 3; i++) {
        let a = (r / 900 + i * .33) % 1;
        e.globalAlpha = .55 * (1 - a), e.strokeStyle = `#d7f4ff`, e.lineWidth = 1.6, e.beginPath(), 
        e.ellipse(t, n, 28 + a * 54, 8 + a * 12, 0, 0, Math.PI * 2), e.stroke();
    }
    let i = e.createRadialGradient(t, n, 4, t, n, 70);
    i.addColorStop(0, `rgba(190, 236, 255, 0.5)`), i.addColorStop(1, `rgba(190, 236, 255, 0)`), 
    e.globalAlpha = 1, e.fillStyle = i, e.beginPath(), e.ellipse(t, n, 78, 18, 0, 0, Math.PI * 2), 
    e.fill(), e.restore();
}

function Rh(e, t, n, r) {
    bh(e, t, n, 124 * (.7 + Math.sin(r / 700) * .15), 30, `rgba(255, 236, 170, 0.55)`, `rgba(120, 168, 92, 0.2)`);
}

function zh(e, t, n, r, i, a) {
    e.save(), e.globalAlpha = .42, e.translate(n, r + i * .46), e.scale(1, -.5), Um(e, t.spec, t.imageUrl, 0, 0, i, !1, a, 1), 
    e.restore();
}

function Bh(e, t) {
    if (bantuCombat44.drawBattle(e, t, { image:Fm, fallback:Um, cage:Uh, rhythm:Wh, level:Gh, evolve:Kh, moves:Wn, effects:Yd })) return;
    let n = jh(e.canvas), r = t.fx?.shake ?? 0, i = t.timeMs ?? (t.time ?? 0) * (1e3 / 60);
    e.save(), e.imageSmoothingEnabled = t.quality !== `標準`;
    let a = i / 1e3;
    e.translate(Math.sin(a * 22) * r, Math.cos(a * 18) * r * .55);
    let o = t.backdrop ?? yl.valley, s = Fm(o), c = t.scene ?? `valley`, l = n.portrait ? Om(n.w, n.h, s?.naturalWidth || 1536, s?.naturalHeight || 864, n.stageTop, n.stageBottom, wm(c)) : Dm(n.w, n.h);
    Th(e, o, t.back, l, n.w, n.h), Mh(n, c, l);
    let u = t.theme ?? (t.scene === `cave` ? `cave` : t.scene === `lake` ? `lake` : `field`), d = Yd(t.fxMode ?? `標準特效`);
    Ih(e, u, n.w, n.h, i, d);
    let f = u === `cave` || t.scene === `cave` || (t.backdrop ?? ``).includes(`cave`), p = !f && (u === `lake` || t.scene === `lake` || (t.backdrop ?? ``).includes(`lake`));
    if (f) {
        let t = e.createLinearGradient(0, 0, n.w, n.h);
        t.addColorStop(0, `rgba(40, 90, 110, 0.16)`), t.addColorStop(1, `rgba(20, 16, 12, 0.08)`), 
        e.fillStyle = t, e.fillRect(0, 0, n.w, n.h);
    } else {
        let t = e.createLinearGradient(0, 0, n.w * .7, n.h);
        t.addColorStop(0, `rgba(255, 220, 150, 0.12)`), t.addColorStop(1, `rgba(255, 220, 150, 0)`), 
        e.fillStyle = t, e.fillRect(0, 0, n.w, n.h);
    }
    let m = n.foeSize * .44, h = n.youSize * .44;
    f ? bh(e, n.foe.x, n.foe.y + m, n.foeSize * .63, 28, `rgba(120, 210, 220, 0.28)`, `rgba(40, 70, 80, 0.12)`) : p ? Lh(e, n.foe.x, n.foe.y + m, i) : Rh(e, n.foe.x, n.foe.y + m, i), 
    bh(e, n.you.x, n.you.y + h, n.youSize * .48, 36, f ? `rgba(140, 210, 220, 0.14)` : `rgba(255, 236, 180, 0.16)`, f ? `rgba(30, 50, 56, 0.1)` : `rgba(70, 96, 52, 0.08)`);
    let g = (t.fx?.flash ?? 0) > .05 || (t.fx?.sparks?.length ?? 0) > 0 || !!t.moveFx, _ = t.moveFx, v = _?.phase ?? `travel`, y = _?.style ?? `shot`, b = n.portrait ? n.youSize / 368 : 1, x = _?.side === 0 ? or(y, v, _.t, 0) : null, ee = _?.side === 1 ? or(y, v, _.t, 1) : null, te = x ? {
        x: x.x * b,
        y: x.y * b
    } : null, ne = ee ? {
        x: ee.x * b,
        y: ee.y * b
    } : null, S = t.hitFlash, C = S ? Math.max(0, 1 - S.t) : 0, re = S?.side === 0 ? Math.sin(S.t * 22) * 12 * C * b : 0, ie = S?.side === 1 ? Math.sin(S.t * 22) * 11 * C * b : 0, ae = S?.side === 0 ? -10 * C * b : 0, oe = S?.side === 1 ? 10 * C * b : 0, se = n.you.x + (te?.x ?? 0) + ae, ce = n.foe.x + (ne?.x ?? 0) + oe, w = n.you.y + (te?.y ?? 0), le = n.foe.y + (ne?.y ?? 0);
    if (yh(e, t.foe, {
        x: ce,
        y: le
    }, a, g), yh(e, t.you, {
        x: se,
        y: w
    }, a + .2, g), t.foe && t.foe.show !== !1) {
        let r = Ph(t.foe, i, .8, 1, d), a = Math.max(0, n.foe.y - le);
        if (t.foe.fainted || Gm(e, n.foe.x, n.foe.y + m, n.foeSize * .28 * r.shadow * (1 - Math.min(.35, a / 40))), 
        (t.foe.speciesId ?? 0) === 11) for (let t of [ -.22, -.1, .1, .22 ]) Gm(e, n.foe.x + n.foeSize * t, n.foe.y + m, n.foeSize * .08);
        sr(e, rr(t.foe.types ?? [], t.foe.traitProfile), ce, le, i, t.foe.speciesId ?? 1), 
        p && zh(e, t.foe, ce, le, n.foeSize, r), _?.side === 1 && v === `travel` && Um(e, t.foe.spec, t.foe.imageUrl, ce - (ne?.x ?? 0) * .35, le, n.foeSize, !1, r, .2), 
        Um(e, t.foe.spec, t.foe.imageUrl, ce + ie, le, n.foeSize, !1, r, t.foe.alpha ?? 1), 
        S?.side === 1 && C > .05 && (e.save(), e.globalAlpha = C * .55, e.fillStyle = `#fffdf6`, 
        e.beginPath(), e.ellipse(ce, le, n.foeSize * .4, n.foeSize * .47, 0, 0, Math.PI * 2), 
        e.fill(), e.globalAlpha = C * .38, e.fillStyle = `#ff6a5a`, e.beginPath(), e.ellipse(ce, le, n.foeSize * .36, n.foeSize * .42, 0, 0, Math.PI * 2), 
        e.fill(), e.globalAlpha = C, e.strokeStyle = `#3a2418`, e.lineWidth = 2.4, e.beginPath(), 
        e.moveTo(ce - 16, le - 10), e.lineTo(ce - 6, le - 6), e.moveTo(ce + 8, le - 6), 
        e.lineTo(ce + 18, le - 10), e.stroke(), e.restore());
    }
    if (t.you && t.you.show !== !1) {
        let r = Ph(t.you, i, 0, 0, d), a = Math.max(0, n.you.y - w);
        if (t.you.fainted || Gm(e, n.you.x, n.you.y + h, n.youSize * .21 * r.shadow * (1 - Math.min(.35, a / 40))), 
        (t.you.speciesId ?? 0) === 11) for (let t of [ -.22, -.1, .1, .22 ]) Gm(e, n.you.x + n.youSize * t, n.you.y + h, n.youSize * .07);
        sr(e, rr(t.you.types ?? [], t.you.traitProfile), se, w, i, t.you.speciesId ?? 1), 
        _?.side === 0 && v === `travel` && Um(e, t.you.spec, t.you.imageUrl, se - (te?.x ?? 0) * .35, w, n.youSize, !0, r, .2), 
        Um(e, t.you.spec, t.you.imageUrl, se + re, w, n.youSize, !0, r, t.you.alpha ?? 1), 
        S?.side === 0 && C > .05 && (e.save(), e.globalAlpha = C * .52, e.fillStyle = `#fffdf6`, 
        e.beginPath(), e.ellipse(se, w, n.youSize * .33, n.youSize * .38, 0, 0, Math.PI * 2), 
        e.fill(), e.globalAlpha = C * .36, e.fillStyle = `#ff6a5a`, e.beginPath(), e.ellipse(se, w, n.youSize * .3, n.youSize * .34, 0, 0, Math.PI * 2), 
        e.fill(), e.globalAlpha = C, e.strokeStyle = `#3a2418`, e.lineWidth = 2.4, e.beginPath(), 
        e.moveTo(se - 18, w - 12), e.lineTo(se - 7, w - 7), e.moveTo(se + 8, w - 7), e.lineTo(se + 18, w - 12), 
        e.stroke(), e.restore());
    }
    let ue = d;
    if (t.moveFx && ue) {
        let r = t.moveFx.side === 0 ? n.you : n.foe, i = t.moveFx.kind === `buff` ? r : t.moveFx.side === 0 ? n.foe : n.you;
        Wn(e, t.moveFx, r, i), (v === `impact` || v === `hitstop`) && cr(e, t.moveFx.kind, i.x, i.y, t.moveFx.t, t.moveFx.seed);
    }
    let de = t.fxKind ?? `mote`;
    for (let n of ue ? t.fx?.sparks ?? [] : []) {
        let t = Math.max(0, n.life / n.max);
        e.globalAlpha = t, e.fillStyle = n.color, e.strokeStyle = n.color, de === `slash` ? (e.lineWidth = 2.4, 
        e.beginPath(), e.moveTo(n.x - 10, n.y + 6), e.lineTo(n.x + 12, n.y - 8), e.stroke()) : de === `ripple` ? (e.lineWidth = 1.6, 
        e.beginPath(), e.arc(n.x, n.y, n.size + (1 - t) * 10, 0, Math.PI * 2), e.stroke()) : de === `leaf` ? (e.beginPath(), 
        e.ellipse(n.x, n.y, n.size * 1.3, n.size * .55, n.x * .02, 0, Math.PI * 2), e.fill()) : de === `ember` ? (e.beginPath(), 
        e.arc(n.x, n.y - (1 - t) * 8, n.size * .85, 0, Math.PI * 2), e.fill()) : (e.beginPath(), 
        e.arc(n.x, n.y, n.size * .8, 0, Math.PI * 2), e.fill());
    }
    if (e.globalAlpha = 1, t.cage && Uh(e, t, n), t.foe && Nh(e, n.foeCard.x, n.foeCard.y, n.cardScale, t.foe, t.hpLabel, !1), 
    t.you && Nh(e, n.youCard.x, n.youCard.y, n.cardScale, t.you, t.hpLabel, !0), n.portrait && (t.rhythm || t.banner || t.levelUp || t.evolve)) {
        let r = Math.min((n.w - 12) / jm, (n.safe - 12) / 720);
        e.save(), e.translate((n.w - jm * r) / 2, 8), e.scale(r, r), t.rhythm && Wh(e, t.rhythm), 
        t.banner && Hh(e, t.banner), t.levelUp && Gh(e, t.levelUp), t.evolve && Kh(e, t.evolve), 
        e.restore();
    } else t.rhythm && Wh(e, t.rhythm), t.banner && Hh(e, t.banner), t.levelUp && Gh(e, t.levelUp), 
    t.evolve && Kh(e, t.evolve);
    for (let r of t.floats ?? []) {
        let t = r.side === 0 ? n.you : n.foe, i = r.age * 22 * (n.portrait ? .7 : 1);
        e.globalAlpha = Math.max(0, 1 - r.age / 1.15), e.fillStyle = `#fff4d2`, e.strokeStyle = `#8a6232`, 
        e.lineWidth = n.portrait ? 3 : 5, e.font = (n.portrait ? `700 22px ` : `700 40px `) + q, 
        e.textAlign = `center`, e.shadowColor = `rgba(212, 176, 106, 0.85)`, e.shadowBlur = 10;
        let a = (r.tag ? r.tag + ` ` : ``) + `−` + r.amount;
        e.fillStyle = r.tag === `要害` ? `#ffe08a` : r.tag === `克制` ? `#ffd0a8` : `#fff4d2`, 
        e.strokeText(a, t.x, t.y - (n.portrait ? 36 : 70) - i), e.fillText(a, t.x, t.y - (n.portrait ? 36 : 70) - i), 
        e.shadowColor = `transparent`;
    }
    e.globalAlpha = 1;
    let fe = t.fx?.flash ?? 0;
    fe > .02 && (e.fillStyle = `rgba(255,255,255,${Math.min(.42, fe)})`, e.fillRect(-20, -20, n.w + 40, n.h + 40));
    let pe = t.fade ?? 0;
    pe > .01 && (e.fillStyle = `rgba(28, 36, 28, ${Math.min(.72, pe)})`, e.fillRect(0, 0, n.w, n.h)), 
    e.restore();
}

function Vh(e, t) {
    e.save(), J(e, 250, 292, 780, 78, 16), e.fillStyle = `rgba(28, 36, 28, 0.88)`, e.fill(), 
    e.strokeStyle = K, e.lineWidth = 2, e.stroke(), e.fillStyle = `#ffe7a8`, e.font = `700 24px ` + q, 
    e.textAlign = `center`, e.textBaseline = `middle`, e.fillText(t, jm / 2, 331), e.restore();
}

function Hh(e, t) {
    e.save(), e.textAlign = `center`, e.textBaseline = `middle`;
    let n = 28;
    for (e.font = `700 ` + n + `px Cubic11, "WenQuanYi Micro Hei", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`; n > 16 && e.measureText(t).width > 520; ) n -= 2, 
    e.font = `700 ` + n + `px Cubic11, "WenQuanYi Micro Hei", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;
    let r = e.measureText(t).width > 520 ? [ t.slice(0, Math.ceil(t.length / 2)), t.slice(Math.ceil(t.length / 2)) ] : [ t ], i = Math.min(560, Math.max(280, Math.max(...r.map(t => e.measureText(t).width)) + 36)), a = r.length > 1 ? 78 : 56;
    J(e, jm / 2 - i / 2, 214, i, a, 16), e.fillStyle = `rgba(28, 36, 28, 0.86)`, e.fill(), 
    e.strokeStyle = K, e.lineWidth = 2, e.stroke(), e.fillStyle = `#ffe7a8`, r.forEach((t, n) => {
        e.fillText(t, jm / 2, 214 + a / 2 + (n - (r.length - 1) / 2) * 26);
    }), e.restore();
}

function Uh(e, t, n = jh(e.canvas)) {
    let r = t.cage;
    if (!r) return;
    let i = Math.max(0, Math.min(1, r.t)), a = r.phase === `approach` ? i : 1, o = n.portrait ? n.you.x - 36 + a * 48 : 180 + a * 280, s = n.portrait ? n.you.y + 28 - Math.abs(Math.sin(a * Math.PI * 4)) * 6 : 500 - Math.abs(Math.sin(a * Math.PI * 4)) * 6;
    nh(e, Lc(t.appearance ?? kc), o - 20, s - 36, 40, `right`, r.phase === `approach`, a, Math.floor(a * 3), 0, 999, Math.floor(a * 2) % 2, !1,t.timeMs??0,0,1,0,0,1,true);
    let c = n.foe.x, l = n.foe.y;
    if (r.phase !== `approach`) {
        let t = r.phase === `drop` ? i : 1, n = l - 150 + t * 150, a = r.phase === `shake` ? Math.sin(i * Math.PI * 6) * .14 : 0;
        e.save(), e.translate(c, n), e.rotate(a);
        let o = e.createRadialGradient(0, -10, 12, 0, -8, 128);
        o.addColorStop(0, `rgba(255, 236, 170, 0.28)`), o.addColorStop(.7, `rgba(232, 196, 112, 0.16)`), 
        o.addColorStop(1, `rgba(232, 196, 112, 0.05)`), e.fillStyle = o, e.strokeStyle = `rgba(255, 226, 150, 0.95)`, 
        e.lineWidth = 3.2, e.beginPath(), e.moveTo(-112, 92), e.lineTo(-112, -8), e.quadraticCurveTo(-112, -128, 0, -156), 
        e.quadraticCurveTo(112, -128, 112, -8), e.lineTo(112, 92), e.closePath(), e.fill(), 
        e.stroke(), e.strokeStyle = `rgba(214, 164, 74, 0.88)`, e.lineWidth = 1.5;
        for (let t = -96; t <= 96; t += 16) e.beginPath(), e.moveTo(t, 88), e.quadraticCurveTo(t * .78, -40, t * .18, -138), 
        e.stroke();
        for (let t = -118; t <= 72; t += 18) {
            let n = Math.max(.18, 1 - ((t + 28) / 150) ** 2), r = 108 * Math.sqrt(n);
            e.beginPath(), e.moveTo(-r, t), e.quadraticCurveTo(0, t + 8, r, t), e.stroke();
        }
        if (e.restore(), (r.phase === `drop` && i > .65 || r.phase === `shake` || r.phase === `hold` || r.phase === `success`) && (e.save(), 
        e.globalAlpha = .9, e.strokeStyle = `#ffe08a`, e.shadowColor = `rgba(255, 214, 110, 0.95)`, 
        e.shadowBlur = 18, e.lineWidth = 4, e.beginPath(), e.ellipse(c, l + 86, 118, 24, 0, 0, Math.PI * 2), 
        e.stroke(), e.restore()), r.phase === `shake` || r.phase === `hold`) for (let t = 0; t < 10; t++) {
            let r = (i + t * .11) % 1;
            e.save(), e.globalAlpha = .35 + r * .6, e.fillStyle = t % 2 ? `#fff6d2` : `#ffe08a`, 
            e.beginPath(), e.arc(c + Math.cos(t * 1.7 + i * 6) * (48 + r * 42), n - 10 + Math.sin(t + i * 8) * 36, 2.6 + r * 2.2, 0, Math.PI * 2), 
            e.fill(), e.restore();
        }
    }
    if (r.phase === `success`) {
        e.save();
        for (let t = 0; t < 16; t++) {
            let n = t / 16 * Math.PI * 2 + i, r = 24 + i * 70;
            e.globalAlpha = 1 - i * .35, e.fillStyle = t % 2 ? `#fff4c4` : `#ffd36a`, e.beginPath(), 
            e.arc(c + Math.cos(n) * r, l + Math.sin(n) * r * .7, 3.2, 0, Math.PI * 2), e.fill();
        }
        e.restore(), Hh(e, `收服成功！`);
    }
    r.phase === `fail` && Vh(e, r.reason || `差一點就罩住了！可以試試再削弱或換高級捕獲籠。`);
}

function Wh(e, t) {
    e.save(), J(e, 168, 292, 944, 292, 18), e.fillStyle = `rgba(24, 36, 30, 0.9)`, e.fill(), 
    e.strokeStyle = K, e.lineWidth = 2, e.stroke(), e.fillStyle = `#f6edd8`, e.font = `700 28px ` + q, 
    e.textAlign = `center`, e.fillText(t.label, 640, 332), J(e, 250, 352, 700, 16, 8), 
    e.fillStyle = `#d9cbb0`, e.fill(), J(e, 250, 352, Math.max(12, 700 * t.favor), 16, 8), 
    e.fillStyle = `#d4b06a`, e.fill(), e.fillStyle = `#f6edd8`, e.font = `600 16px ` + q, 
    e.fillText(`好感`, 220, 366);
    let n = t.targetX;
    J(e, 240, 484, 820, 32, 16), e.fillStyle = `#1a2420`, e.fill(), e.strokeStyle = `#8a6232`, 
    e.lineWidth = 2, e.stroke(), J(e, n - 72, 488, 144, 24, 12), e.fillStyle = `rgba(72, 168, 104, 0.55)`, 
    e.fill(), J(e, n - 36, 488, 72, 24, 12), e.fillStyle = `rgba(232, 188, 74, 0.72)`, 
    e.fill(), e.save(), e.shadowColor = `rgba(255, 220, 120, 0.95)`, e.shadowBlur = 16, 
    e.strokeStyle = `#ffe08a`, e.lineWidth = 3, e.beginPath(), e.arc(n, 500, 22, 0, Math.PI * 2), 
    e.stroke(), e.restore(), e.fillStyle = `#d7f0dc`, e.font = `600 13px ` + q, e.fillText(`良好`, n - 78, 542), 
    e.fillStyle = `#ffe7a8`, e.fillText(`完美`, n, 542);
    for (let n of t.orbs) {
        for (let t = 4; t >= 1; t--) e.globalAlpha = .12 * t, e.fillStyle = `#ffe7a0`, e.beginPath(), 
        e.arc(n.x + t * 16, 500, 10 - t, 0, Math.PI * 2), e.fill();
        e.globalAlpha = 1, e.beginPath(), e.arc(n.x, 500, n.hot ? 16 : 13, 0, Math.PI * 2), 
        e.fillStyle = n.hot ? `#fff1b0` : `#f0c36a`, e.shadowColor = `rgba(255, 220, 120, 0.9)`, 
        e.shadowBlur = 12, e.fill(), e.shadowBlur = 0;
    }
    if (t.judge) {
        let r = t.judge, i = t.note || _o(r === `perfect` || r === `good` || r === `early` || r === `late` ? r : `late`);
        e.fillStyle = r === `perfect` ? `#ffe08a` : r === `good` ? `#7dcea0` : `#d9897c`, 
        e.font = `700 26px ` + q, e.fillText(i, n, 458);
    }
    e.restore();
}

function Gh(e, t) {
    e.save(), J(e, 390, 180, 500, 280, 18), e.fillStyle = `rgba(255, 248, 230, 0.96)`, 
    e.fill(), e.strokeStyle = `#8a6232`, e.lineWidth = 3, e.stroke(), e.fillStyle = `#3d2a18`, 
    e.font = `700 32px ` + q, e.textAlign = `center`, e.fillText(t.name + `升級了`, 640, 236), 
    e.font = `700 20px ` + q, t.lines.forEach((t, n) => e.fillText(t, 640, 286 + n * 32)), 
    e.restore();
}

function Kh(e, t) {
    let n = t.t, r = n < .28 ? n / .28 : n < .62 ? 1 : Math.max(0, 1 - (n - .62) / .38);
    e.save(), e.fillStyle = `rgba(255,252,240,${.18 + r * .55})`, e.fillRect(0, 0, jm, 720);
    let i = n < .52 ? t.fromUrl : t.toUrl, a = i ? Fm(i) : null;
    if (a) {
        e.globalAlpha = n < .42 ? 1 : n < .58 ? .28 + r * .2 : 1;
        let t = 280 * (n < .52 ? 1 + r * .04 : 1.04 - (n - .52) * .06);
        e.drawImage(a, 640 - t / 2, 180 + (280 - t) / 2, t, t);
    }
    e.globalAlpha = 1, e.fillStyle = `#3d2a18`, e.font = `700 30px ` + q, e.textAlign = `center`, 
    e.fillText(n < .52 ? `光芒包住了身體` : `進化成了` + t.name, 640, 500), e.restore();
}

var qh = [ `up`, `down`, `left`, `right`, `run`, `confirm`, `back`, `menu`, `interact`, `ride`, `skill`, `slot1`, `slot2`, `slot3`, `slot4`, `slot5`, `slot6` ], Jh = `mengshou:keys`, Yh = {
    up: [ `KeyW`, `ArrowUp` ],
    down: [ `KeyS`, `ArrowDown` ],
    left: [ `KeyA`, `ArrowLeft` ],
    right: [ `KeyD`, `ArrowRight` ],
    run: [ `ShiftLeft`, `ShiftRight` ],
    confirm: [ `Enter` ],
    back: [ `Escape` ],
    menu: [ `Escape` ],
    interact: [ `Space` ],
    ride: [ `KeyR` ],
    skill: [ `KeyF` ],
    slot1: [ `Digit1` ],
    slot2: [ `Digit2` ],
    slot3: [ `Digit3` ],
    slot4: [ `Digit4` ],
    slot5: [ `Digit5` ],
    slot6: [ `Digit6` ]
};

function Xh(e) {
    let t = {
        Enter: `確認鍵`,
        Space: `空白鍵`,
        Escape: `返回鍵`,
        ShiftLeft: `換檔鍵`,
        ShiftRight: `換檔鍵`,
        ArrowUp: `方向鍵`,
        ArrowDown: `方向鍵`,
        ArrowLeft: `方向鍵`,
        ArrowRight: `方向鍵`,
        KeyW: `上移字母鍵`,
        KeyS: `下移字母鍵`,
        KeyA: `左移字母鍵`,
        KeyD: `右移字母鍵`,
        KeyE: `交談字母鍵`,
        KeyR: `騎乘鍵`,
        KeyF: `夥伴技鍵`
    };
    if (t[e]) return t[e];
    if (e.startsWith(`Digit`)) {
        let t = e.slice(5);
        return /^[0-9]$/.test(t) ? t : `數字鍵`;
    }
    return e.startsWith(`Key`) && e.length === 4 ? `字母鍵` : `自訂鍵`;
}

function Zh(e) {
    let t = {
        ...Yh,
        ...Object.fromEntries(qh.map(e => [ e, [ ...Yh[e] ] ]))
    };
    try {
        let n = e.getItem(Jh);
        if (!n) return t;
        let r = JSON.parse(n);
        for (let e of qh) {
            let n = r[e];
            Array.isArray(n) && n.length > 0 && n.every(e => typeof e == `string`) && (t[e] = n);
        }
    } catch {
        return t;
    }
    return t;
}

function Qh(e, t) {
    e.setItem(Jh, JSON.stringify(t));
}

function $h(e, t, n) {
    let r = Object.fromEntries(qh.map(t => [ t, [ ...e[t] ] ])), i = qh.find(e => e !== t && r[e].includes(n)) ?? null, a = r[t].filter(e => e !== n);
    if (r[t] = [ n ], i) {
        let e = r[i].filter(e => e !== n);
        r[i] = a.length ? a : e.length ? e : [ ...Yh[i] ].filter(e => e !== n), r[i].length || (r[i] = [ ...Yh[i] ]);
    }
    return {
        binds: r,
        swapped: i
    };
}

function eg() {
    return Object.fromEntries(qh.map(e => [ e, [ ...Yh[e] ] ]));
}

var tg = [ {
    id: `up`,
    label: `向上移動`
}, {
    id: `down`,
    label: `向下移動`
}, {
    id: `left`,
    label: `向左移動`
}, {
    id: `right`,
    label: `向右移動`
}, {
    id: `run`,
    label: `跑步`
}, {
    id: `confirm`,
    label: `確認`
}, {
    id: `interact`,
    label: `交談`
}, {
    id: `ride`,
    label: `騎乘`
}, {
    id: `skill`,
    label: `夥伴技`
}, {
    id: `back`,
    label: `返回`
}, {
    id: `slot1`,
    label: `隊伍`
}, {
    id: `slot2`,
    label: `背包`
}, {
    id: `slot3`,
    label: `圖鑑`
}, {
    id: `slot4`,
    label: `設定`
}, {
    id: `slot5`,
    label: `手帖`
} ];

function Y(e, t) {
    return (e === `up` || e === `down` || e === `left` || e === `right`) && t[e].some(e => e.startsWith(`Arrow`)) ? `方向鍵` : e === `back` && t.back.includes(`Escape`) ? `返回鍵` : e === `confirm` && t.confirm.includes(`Enter`) ? `確認鍵` : e === `run` && (t.run.includes(`ShiftLeft`) || t.run.includes(`ShiftRight`)) ? `換檔鍵` : Xh(t[e][0] ?? ``);
}

function ng(e, t, n) {
    return e[t].includes(n);
}

function rg(e, t) {
    for (let n of [ `up`, `down`, `left`, `right` ]) if (e[n].includes(t)) return n;
    return null;
}

function ig(e) {
    let t = e.toLowerCase();
    return t.includes(`054c`) || t.includes(`sony`) || t.includes(`dual`) || t.includes(`playstation`) || t.includes(`wireless controller`) ? `playstation` : `xbox`;
}

function ag(e, t) {
    let n = .45, r = t.axes[0] ?? 0, i = t.axes[1] ?? 0, a = [];
    if ((i < -.45 || t.buttons[12]) && a.push(`up`), (i > n || t.buttons[13]) && a.push(`down`), 
    (r < -.45 || t.buttons[14]) && a.push(`left`), (r > n || t.buttons[15]) && a.push(`right`), 
    !e) return {
        held: a,
        pressed: []
    };
    let o = t => !!e.buttons[t], s = [];
    t.buttons[0] && !o(0) && s.push(`confirm`), t.buttons[1] && !o(1) && s.push(`back`), 
    t.buttons[9] && !o(9) && s.push(`menu`);
    let c = o(12) || e.axes[1] < -.45, l = o(13) || e.axes[1] > n;
    return (t.buttons[12] || i < -.45) && !c && s.push(`up`), (t.buttons[13] || i > n) && !l && s.push(`down`), 
    {
        held: a,
        pressed: s
    };
}

var og = {
    id: `placeholder`,
    bones: [ {
        id: `root`,
        x: 0,
        y: 0,
        rot: 0,
        sx: 1,
        sy: 1
    }, {
        id: `body`,
        parent: `root`,
        x: 0,
        y: 0,
        rot: 0,
        sx: 1,
        sy: 1
    }, {
        id: `head`,
        parent: `body`,
        x: 0,
        y: -20,
        rot: 0,
        sx: 1,
        sy: 1
    } ],
    slots: [ {
        id: `main`,
        bone: `body`,
        art: `builtin`
    } ],
    mesh: [ {
        x: -16,
        y: -8,
        bones: [ {
            id: `body`,
            w: 1
        } ]
    }, {
        x: 16,
        y: -8,
        bones: [ {
            id: `body`,
            w: 1
        } ]
    }, {
        x: 10,
        y: -24,
        bones: [ {
            id: `body`,
            w: .35
        }, {
            id: `head`,
            w: .65
        } ]
    }, {
        x: -16,
        y: 18,
        bones: [ {
            id: `body`,
            w: 1
        } ]
    } ],
    clips: [ {
        id: `idle`,
        loop: !0,
        duration: 1.2,
        keys: [ {
            t: 0,
            bones: {
                body: {
                    sx: 1,
                    sy: 1
                }
            }
        }, {
            t: .6,
            bones: {
                body: {
                    sx: 1.06,
                    sy: .94
                }
            }
        }, {
            t: 1.2,
            bones: {
                body: {
                    sx: 1,
                    sy: 1
                }
            }
        } ]
    }, {
        id: `hit`,
        duration: .28,
        keys: [ {
            t: 0,
            bones: {
                root: {
                    x: 0,
                    rot: 0
                }
            }
        }, {
            t: .08,
            bones: {
                root: {
                    x: -22,
                    rot: -.25
                }
            }
        }, {
            t: .28,
            bones: {
                root: {
                    x: 0,
                    rot: 0
                }
            }
        } ]
    }, {
        id: `faint`,
        duration: .7,
        keys: [ {
            t: 0,
            bones: {
                root: {
                    y: 0,
                    rot: 0,
                    sy: 1
                }
            }
        }, {
            t: .7,
            bones: {
                root: {
                    y: 28,
                    rot: 1.45,
                    sy: .55
                }
            }
        } ]
    }, {
        id: `lunge`,
        duration: .36,
        keys: [ {
            t: 0,
            bones: {
                root: {
                    x: 0
                }
            }
        }, {
            t: .14,
            bones: {
                root: {
                    x: 42
                }
            }
        }, {
            t: .36,
            bones: {
                root: {
                    x: 0
                }
            }
        } ]
    }, {
        id: `cast`,
        duration: .48,
        keys: [ {
            t: 0,
            bones: {
                body: {
                    rot: 0,
                    y: 0
                },
                head: {
                    y: -20,
                    rot: 0
                }
            }
        }, {
            t: .2,
            bones: {
                body: {
                    rot: -.4,
                    y: -10
                },
                head: {
                    y: -36,
                    rot: -.35
                }
            }
        }, {
            t: .48,
            bones: {
                body: {
                    rot: 0,
                    y: 0
                },
                head: {
                    y: -20,
                    rot: 0
                }
            }
        } ]
    }, {
        id: `slam`,
        duration: .42,
        keys: [ {
            t: 0,
            bones: {
                body: {
                    rot: 0
                }
            }
        }, {
            t: .14,
            bones: {
                body: {
                    rot: -.9
                }
            }
        }, {
            t: .26,
            bones: {
                body: {
                    rot: .55
                }
            }
        }, {
            t: .42,
            bones: {
                body: {
                    rot: 0
                }
            }
        } ]
    }, {
        id: `spin`,
        duration: .5,
        keys: [ {
            t: 0,
            bones: {
                root: {
                    rot: 0
                }
            }
        }, {
            t: .5,
            bones: {
                root: {
                    rot: 6.2832
                }
            }
        } ]
    }, {
        id: `ranged`,
        duration: .4,
        keys: [ {
            t: 0,
            bones: {
                body: {
                    x: 0
                }
            }
        }, {
            t: .1,
            bones: {
                body: {
                    x: -14
                }
            }
        }, {
            t: .24,
            bones: {
                body: {
                    x: 22
                }
            }
        }, {
            t: .4,
            bones: {
                body: {
                    x: 0
                }
            }
        } ]
    }, {
        id: `still`,
        duration: .3,
        keys: [ {
            t: 0,
            bones: {}
        } ]
    } ]
}, sg = {
    slash: {
        count: 18,
        speed: 108,
        life: .48,
        shake: 5,
        flash: .28,
        color: `#f4efe4`,
        shot: !1
    },
    impact: {
        count: 22,
        speed: 112,
        life: .48,
        shake: 6,
        flash: .34,
        color: `#e2b143`,
        shot: !1
    },
    burst: {
        count: 22,
        speed: 86,
        life: .48,
        shake: 4,
        flash: .32,
        color: `#e07a5f`,
        shot: !1
    },
    shot: {
        count: 1,
        speed: 280,
        life: .48,
        shake: 3,
        flash: .22,
        color: `#f7f1e6`,
        shot: !0
    },
    glow: {
        count: 18,
        speed: 28,
        life: .48,
        shake: 1,
        flash: .2,
        color: `#9ad7a4`,
        shot: !1
    },
    ring: {
        count: 20,
        speed: 48,
        life: .48,
        shake: 1,
        flash: .18,
        color: `#8ec6d8`,
        shot: !1
    }
}, cg = og, lg = sg;

function ug(e) {
    return lg[e];
}

function dg(e, t) {
    let n = {};
    for (let r of e.bones) {
        let e = t?.[r.id] ?? {};
        n[r.id] = {
            x: e.x ?? r.x,
            y: e.y ?? r.y,
            rot: e.rot ?? r.rot,
            sx: e.sx ?? r.sx,
            sy: e.sy ?? r.sy
        };
    }
    return n;
}

function fg(e, t, n) {
    let r = e.clips.find(e => e.id === t);
    if (!r || !r.keys.length) return dg(e, void 0);
    let i = [ ...r.keys ].sort((e, t) => e.t - t.t), a = r.duration || i[i.length - 1].t || 1, o = r.loop ? (n % a + a) % a : Math.min(Math.max(n, 0), a);
    if (o <= i[0].t) return dg(e, i[0].bones);
    let s = i[i.length - 1];
    if (o >= s.t) return dg(e, s.bones);
    let c = 0;
    for (;c < i.length - 1 && !(o >= i[c].t && o <= i[c + 1].t); ) c++;
    let l = i[c], u = i[c + 1], d = (o - l.t) / (u.t - l.t || 1), f = dg(e, l.bones), p = dg(e, u.bones), m = {};
    for (let t of e.bones) {
        let e = f[t.id], n = p[t.id];
        m[t.id] = {
            x: e.x + (n.x - e.x) * d,
            y: e.y + (n.y - e.y) * d,
            rot: e.rot + (n.rot - e.rot) * d,
            sx: e.sx + (n.sx - e.sx) * d,
            sy: e.sy + (n.sy - e.sy) * d
        };
    }
    return m;
}

function pg(e, t, n, r = `body`) {
    let i = fg(e, t, n), a = new Map(e.bones.map(e => [ e.id, e.parent ])), o = [], s = new Set, c = r;
    for (;c && !s.has(c); ) s.add(c), o.push(c), c = a.get(c);
    o.reverse();
    let l = 0, u = 0, d = 0, f = 1, p = 1;
    for (let e of o) {
        let t = i[e], n = Math.cos(d), r = Math.sin(d), a = t.x * f, o = t.y * p;
        l += n * a - r * o, u += r * a + n * o, d += t.rot, f *= t.sx, p *= t.sy;
    }
    return {
        x: l,
        y: u,
        rot: d,
        sx: f,
        sy: p
    };
}

function mg(e, t) {
    return e.clips.find(e => e.id === t)?.duration ?? .3;
}

function hg(e, t) {
    return !!e.clips.find(e => e.id === t)?.loop;
}

function gg(e) {
    return e.id === `pearl` || e.id === `clockout` ? {
        action: `ranged`,
        vfx: `shot`,
        sfx: `shot`
    } : e.id === `ink_flame` || e.id === `wish` ? {
        action: `cast`,
        vfx: `burst`,
        sfx: `cast`
    } : e.id === `slack` ? {
        action: `still`,
        vfx: `glow`,
        sfx: `soft`
    } : e.id === `rice` ? {
        action: `slam`,
        vfx: `impact`,
        sfx: `heavy`
    } : e.id === `got_it` ? {
        action: `lunge`,
        vfx: `slash`,
        sfx: `hit`
    } : e.healPercent ? {
        action: `still`,
        vfx: `glow`,
        sfx: `soft`
    } : e.category === `status` ? {
        action: `cast`,
        vfx: `ring`,
        sfx: `chime`
    } : e.category === `special` ? e.power >= 70 ? {
        action: `cast`,
        vfx: `burst`,
        sfx: `cast`
    } : {
        action: `ranged`,
        vfx: `shot`,
        sfx: `shot`
    } : e.power >= 70 ? {
        action: `spin`,
        vfx: `slash`,
        sfx: `heavy`
    } : e.power >= 55 ? {
        action: `slam`,
        vfx: `impact`,
        sfx: `heavy`
    } : {
        action: `lunge`,
        vfx: `slash`,
        sfx: `hit`
    };
}

function _g() {
    return {
        sparks: [],
        flash: 0,
        shake: 0
    };
}

function vg(e, t, n, r) {
    if (!t) return e;
    let i = e.sparks.slice();
    if (t.shot) {
        let e = r.x - n.x, a = r.y - n.y, o = Math.hypot(e, a) || 1;
        i.push({
            x: n.x,
            y: n.y,
            vx: e / o * t.speed,
            vy: a / o * t.speed,
            life: t.life,
            max: t.life,
            size: 14,
            color: t.color
        });
    } else {
        let e = Math.max(1, t.count);
        for (let n = 0; n < e; n++) {
            let a = Math.PI * 2 * n / e;
            i.push({
                x: r.x,
                y: r.y,
                vx: Math.cos(a) * t.speed,
                vy: Math.sin(a) * t.speed,
                life: t.life,
                max: t.life,
                size: 11,
                color: t.color
            });
        }
    }
    return {
        sparks: i,
        flash: Math.max(e.flash, t.flash),
        shake: Math.max(e.shake, t.shake)
    };
}

function yg(e, t) {
    let n = [];
    for (let r of e.sparks) {
        let e = r.life - t;
        e <= 0 || n.push({
            ...r,
            x: r.x + r.vx * t,
            y: r.y + r.vy * t,
            life: e
        });
    }
    return {
        sparks: n,
        flash: Math.max(0, e.flash - t * .85),
        shake: Math.max(0, e.shake - t * 7.5)
    };
}

function bg(e, t, n) {
    let r = Vr(n, e), i = n.tierById.get(r.tier);
    return n.transforms.map(r => n.rules.oneTransformTotal && t.length ? {
        id: r.id,
        name: r.name,
        ok: !1,
        reason: `這場已經變過一次`,
        consumeItem: r.consumeItem
    } : t.includes(r.id) ? {
        id: r.id,
        name: r.name,
        ok: !1,
        reason: `這場已經用過`,
        consumeItem: r.consumeItem
    } : r.minAffection && e.affection < r.minAffection ? {
        id: r.id,
        name: r.name,
        ok: !1,
        reason: `親密度不夠`,
        consumeItem: r.consumeItem
    } : r.minTierOrder && (i?.order ?? 0) < r.minTierOrder ? {
        id: r.id,
        name: r.name,
        ok: !1,
        reason: `階位還不到`,
        consumeItem: r.consumeItem
    } : r.maxTierOrder && (i?.order ?? 99) > r.maxTierOrder ? {
        id: r.id,
        name: r.name,
        ok: !1,
        reason: `階位超過了`,
        consumeItem: r.consumeItem
    } : {
        id: r.id,
        name: r.name,
        ok: !0,
        reason: r.text,
        consumeItem: r.consumeItem
    });
}

var xg = () => ({
    hp: 0,
    patk: 0,
    pdef: 0,
    satk: 0,
    sdef: 0,
    spe: 0
});

function Sg(e, t, n = []) {
    let r = globalThis.structuredClone ? structuredClone(e) : JSON.parse(JSON.stringify(e));
    return {
        mon: r,
        stats: Hr(r, t, n),
        stages: xg(),
        status: null,
        shield: 0,
        transformId: null,
        transformLeft: 0,
        usedTransform: !1,
        participated: !1
    };
}

function Cg(e, t, n, r) {
    let i = {
        kind: e,
        rng: r >>> 0 || 1,
        turn: 1,
        sides: [ t, n ]
    };
    return i.sides[0].party[i.sides[0].active].participated = !0, i.sides[1].party[i.sides[1].active].participated = !0, 
    i;
}

function wg(e) {
    return e.party.map((e, t) => e.mon.hp > 0 && !e.mon.isEgg ? t : -1).filter(e => e >= 0);
}

function Tg(e) {
    return e.party[e.active];
}

function Eg(e, t, n) {
    let r = e.stats[t] * (t === `hp` ? 1 : 1 + n.rules.stageStep * Math.max(-n.rules.stageCap, Math.min(n.rules.stageCap, e.stages[t])));
    if (t === `patk` && e.status === `burn` && (r *= n.rules.burnPatk), t === `spe` && e.status === `chill` && (r *= n.rules.chillSpe), 
    e.transformId) {
        let i = n.transformById.get(e.transformId);
        r *= i?.statMult?.[t] ?? 1;
    }
    return Math.max(1, r);
}

function Dg(e) {
    let t = e.rules.levelScaleBase + e.level * e.rules.levelScalePer, n = Math.max(1, e.defense), r = Math.floor(e.power * (e.attack / n) * t * e.mult * e.skill * (e.crit ? e.rules.critMult : 1) * e.variance);
    return r < 1 && (r = 1), r;
}

function Og(e, t) {
    let n = t.sides[e], r = Tg(n);
    return {
        t: `hp`,
        side: e,
        index: n.active,
        hp: r.mon.hp,
        max: r.stats.hp
    };
}

function kg(e, t, n, r) {
    let i = Tg(t.sides[e]);
    i.mon.hp > 0 || (n.push({
        t: `faint`,
        side: e,
        index: t.sides[e].active
    }), n.push({
        t: `react`,
        side: e,
        clip: `faint`
    }), n.push({
        t: `text`,
        s: Ag(i, r) + `倒下了`
    }), wg(t.sides[e]).filter(n => n !== t.sides[e].active).length || (t.outcome = e === 0 ? `win1` : `win0`));
}

function Ag(e, t) {
    return t.speciesById.get(e.mon.speciesId)?.name ?? `夥伴`;
}

function jg(e, t, n, r) {
    e.stages[t] = Math.max(-r.rules.stageCap, Math.min(r.rules.stageCap, e.stages[t] + n));
}

function Mg(e, t, n, r, i) {
    let a = e.sides[t], o = e.sides[+(t === 0)], s = Tg(a), c = Tg(o);
    if (s.mon.hp <= 0 || e.outcome) return;
    s.participated = !0;
    let l = Ag(s, r), u = Ag(c, r);
    if (n.kind === `forfeit`) {
        e.outcome = t === 0 ? `forfeit0` : `forfeit1`, i.push({
            t: `text`,
            s: l + `這邊認輸了`
        });
        return;
    }
    if (n.kind === `switch`) {
        if (!wg(a).includes(n.index) || n.index === a.active) {
            i.push({
                t: `text`,
                s: `換不了`
            });
            return;
        }
        a.active = n.index;
        let e = Tg(a);
        e.participated = !0, e.stages = xg(), i.push({
            t: `switch`,
            side: t,
            index: n.index
        }), i.push({
            t: `text`,
            s: `換上` + Ag(e, r)
        });
        return;
    }
    if (n.kind === `item`) {
        let a = r.itemById.get(n.itemId);
        if (!a?.effect.healHp && !a?.effect.healPercent && !a?.effect.fullHeal && !a?.effect.cureStatus) {
            i.push({
                t: `text`,
                s: `現在用不了`
            });
            return;
        }
        i.push({
            t: `consume`,
            itemId: n.itemId
        }), a.effect.fullHeal ? s.mon.hp = s.stats.hp : a.effect.healHp ? s.mon.hp = Math.min(s.stats.hp, s.mon.hp + a.effect.healHp) : a.effect.healPercent && (s.mon.hp = Math.min(s.stats.hp, s.mon.hp + Math.max(1, Math.floor(s.stats.hp * a.effect.healPercent)))), 
        a.effect.cureStatus && (s.status = null), i.push({
            t: `text`,
            s: l + `使用了` + a.name
        }), i.push(Og(t, e));
        return;
    }
    if (n.kind === `catch`) {
        let a = di({
            kind: e.kind,
            itemId: n.itemId,
            catchTries: e.catchTries ?? 0,
            foeHp: c.mon.hp,
            db: r
        });
        if (t !== 0) {
            i.push({
                t: `text`,
                s: `這裡不能收服`
            });
            return;
        }
        if (a && c.mon.hp > 0) {
            i.push({
                t: `text`,
                s: a
            });
            return;
        }
        if (c.mon.hp <= 0) {
            i.push({
                t: `text`,
                s: u + `逃走了`
            }), e.outcome = `fled`;
            return;
        }
        let o = r.itemById.get(n.itemId)?.effect.catchPower ?? 0;
        i.push({
            t: `consume`,
            itemId: n.itemId
        }), e.catchTries = (e.catchTries ?? 0) + 1;
        let s = ni(c.mon, o, c.status, r), [l, d] = z(e.rng);
        e.rng = d;
        let f = s > 0 && l <= s, p = f ? 3 : l < s + .25 ? 2 : +(l < s + .5);
        i.push({
            t: `catch`,
            ok: f,
            shakes: p
        }), i.push({
            t: `text`,
            s: f ? `收服了` + u + `！` : u + `掙脫了`
        }), f && (c.mon.hp = 0, e.outcome = `caught`);
        return;
    }
    if (n.kind === `bond`) {
        let a = fi({
            kind: e.kind,
            bondTries: e.bondTries ?? 0,
            foeHp: c.mon.hp
        });
        if (t !== 0 || a && c.mon.hp > 0) {
            i.push({
                t: `text`,
                s: a || `這裡不能溝通`
            });
            return;
        }
        if (c.mon.hp <= 0) {
            i.push({
                t: `text`,
                s: u + `逃走了`
            }), e.outcome = `fled`;
            return;
        }
        let o = ri(c.mon, n.offer, n.beats, n.reputation, r, n.cageMult ?? 1);
        if (o <= 0) {
            i.push({
                t: `text`,
                s: `這隻萌伴不能用溝通收服`
            });
            return;
        }
        n.offer === `food` && n.foodId && i.push({
            t: `consume`,
            itemId: n.foodId
        }), e.bondTries = (e.bondTries ?? 0) + 1;
        let [s, l] = z(e.rng);
        e.rng = l;
        let d = s <= o;
        i.push({
            t: `catch`,
            ok: d,
            shakes: d ? 3 : n.beats > 1 ? 2 : 1
        }), i.push({
            t: `text`,
            s: d ? `收服了` + u + `！` : u + `還不想同行`
        }), d && (c.mon.hp = 0, e.outcome = `caught`);
        return;
    }
    if (n.kind === `run`) {
        if (e.kind !== `wild` || t !== 0) {
            i.push({
                t: `text`,
                s: `走不開`
            });
            return;
        }
        let n = Eg(s, `spe`, r) >= Eg(c, `spe`, r), [a, o] = z(e.rng);
        e.rng = o;
        let l = a <= (n ? r.rules.fleeFaster : r.rules.fleeSlower);
        i.push({
            t: `run`,
            ok: l
        }), i.push({
            t: `text`,
            s: l ? `順利脫身了` : `沒甩掉`
        }), l && (e.outcome = `fled`);
        return;
    }
    if (n.kind === `transform`) {
        let e = bg(s.mon, s.usedTransform ? [ `*` ] : [], r).find(e => e.id === n.transformId), a = r.transformById.get(n.transformId), o = bg(s.mon, s.usedTransform ? [ n.transformId ] : [], r).find(e => e.id === n.transformId);
        if (!a || !o?.ok) {
            i.push({
                t: `text`,
                s: o?.reason || e?.reason || `現在不能變身`
            });
            return;
        }
        a.consumeItem && i.push({
            t: `consume`,
            itemId: a.consumeItem
        }), s.transformId = a.id, s.transformLeft = a.durationTurns, s.usedTransform = !0, 
        a.shieldPercent && (s.shield = Math.floor(s.stats.hp * a.shieldPercent)), i.push({
            t: `transform`,
            side: t,
            id: a.id
        }), i.push({
            t: `text`,
            s: l + a.text
        });
        return;
    }
    let d = r.moveById.get(n.moveId);
    if (!d || !s.mon.moves.includes(d.id)) {
        i.push({
            t: `text`,
            s: `招式使不出來`
        });
        return;
    }
    let f = r.personalityById.get(s.mon.personalityId);
    if (f?.quirk?.kind === `skip`) {
        let [t, n] = z(e.rng);
        if (e.rng = n, t < (f.quirk.chance ?? 0)) {
            i.push({
                t: `text`,
                s: f.quirk.text
            });
            return;
        }
    }
    i.push({
        t: `text`,
        s: l + `使出` + d.name
    }), i.push({
        t: `show`,
        side: t,
        moveId: d.id
    });
    let [p, m] = z(e.rng);
    if (e.rng = m, p > d.accuracy / 100) {
        i.push({
            t: `text`,
            s: `沒打中`
        });
        return;
    }
    if (d.healPercent) {
        if (s.lastMove === d.id) {
            i.push({
                t: `text`,
                s: `還沒緩過來`
            });
            return;
        }
        s.mon.hp = Math.min(s.stats.hp, s.mon.hp + Math.max(1, Math.floor(s.stats.hp * d.healPercent))), 
        s.lastMove = d.id, i.push({
            t: `text`,
            s: l + `恢復了生命`
        }), i.push(Og(t, e));
        return;
    }
    if (d.power <= 0) {
        Ng(s, c, d.effect, 1, r, i, t), s.lastMove = d.id;
        return;
    }
    let h = d.category === `special` ? `satk` : `patk`, g = d.category === `special` ? `sdef` : `pdef`, [_, v] = z(e.rng);
    e.rng = v;
    let [y, b] = z(e.rng);
    e.rng = b;
    let x = y < r.rules.critChance, ee = r.rules.varianceMin + _ * (1 - r.rules.varianceMin), te = Vr(r, s.mon).types, ne = Vr(r, c.mon).types, S = Ia(d.type, ne, r), C = La(d.type, te, r), re = Dg({
        power: d.power,
        attack: Eg(s, h, r),
        defense: Eg(c, g, r),
        level: s.mon.level,
        mult: S,
        skill: C,
        crit: x,
        variance: ee,
        rules: r.rules
    });
    if (c.shield > 0) {
        let e = Math.min(c.shield, re);
        c.shield -= e, re -= e;
    }
    if (c.mon.hp = Math.max(0, c.mon.hp - re), x && i.push({
        t: `text`,
        s: `打中要害`
    }), S > 1.05) {
        i.push({
            t: `text`,
            s: `屬性克制，傷害變高`
        });
        let e = r.personalityById.get(c.mon.personalityId)?.quirk;
        e?.kind === `text_on_se` && i.push({
            t: `text`,
            s: e.text
        });
    } else S < .95 && S > 0 ? i.push({
        t: `text`,
        s: `屬性被壓住，傷害變低`
    }) : S === 0 && i.push({
        t: `text`,
        s: `沒有起作用`
    });
    if (i.push(Og(+(t === 0), e)), i.push({
        t: `react`,
        side: +(t === 0),
        clip: `hit`
    }), s.lastMove = d.id, c.mon.hp > 0 && d.effect && (d.effectChance ?? 1) > 0) {
        let [n, a] = z(e.rng);
        e.rng = a, n <= (d.effectChance ?? 1) && Ng(s, c, d.effect, 1, r, i, t);
    }
    kg(+(t === 0), e, i, r);
}

function Ng(e, t, n, r, i, a, o) {
    if (!n) return;
    let s = {
        atk_up: `patk`,
        def_up: `pdef`,
        spd_up: `spe`,
        satk_up: `satk`,
        sdef_up: `sdef`
    }, c = {
        atk_down: `patk`,
        def_down: `pdef`,
        spd_down: `spe`,
        satk_down: `satk`,
        sdef_down: `sdef`
    };
    s[n] ? (jg(e, s[n], 1, i), a.push({
        t: `text`,
        s: `能力上升了`
    })) : c[n] ? (jg(t, c[n], -1, i), a.push({
        t: `text`,
        s: `能力下降了`
    })) : n === `burn` && t.status !== `burn` ? (t.status = `burn`, a.push({
        t: `text`,
        s: `留下焦痕`
    })) : n === `poison` && t.status !== `poison` ? (t.status = `poison`, a.push({
        t: `text`,
        s: `染上毒`
    })) : n === `chill` && t.status !== `chill` && (t.status = `chill`, a.push({
        t: `text`,
        s: `腳步變冷`
    }));
}

function Pg(e, t) {
    return e.kind === `switch` ? 30 : e.kind === `forfeit` || e.kind === `run` ? 20 : e.kind === `item` || e.kind === `catch` || e.kind === `bond` || e.kind === `transform` ? 10 : e.kind === `move` ? t.moveById.get(e.moveId)?.priority ?? 0 : 0;
}

function Fg(e, t, n, r) {
    let i = [];
    if (e.outcome) return {
        events: i,
        needSwitch: []
    };
    if (t.kind === `catch`) {
        let n = Tg(e.sides[1]), a = di({
            kind: e.kind,
            itemId: t.itemId,
            catchTries: e.catchTries ?? 0,
            foeHp: n.mon.hp,
            db: r
        });
        if (a && n.mon.hp > 0) return i.push({
            t: `text`,
            s: a
        }), {
            events: i,
            needSwitch: []
        };
    }
    if (t.kind === `bond`) {
        let t = Tg(e.sides[1]), n = fi({
            kind: e.kind,
            bondTries: e.bondTries ?? 0,
            foeHp: t.mon.hp
        });
        if (n && t.mon.hp > 0) return i.push({
            t: `text`,
            s: n
        }), {
            events: i,
            needSwitch: []
        };
    }
    let a = [ 0, 1 ], o = Pg(t, r), s = Pg(n, r);
    if (o !== s) a.sort((e, t) => (t === 0 ? o : s) - (e === 0 ? o : s)); else {
        let t = Eg(Tg(e.sides[0]), `spe`, r), n = Eg(Tg(e.sides[1]), `spe`, r);
        if (n > t) a.reverse(); else if (n === t) {
            let [t, n] = z(e.rng);
            e.rng = n, t > .5 && a.reverse();
        }
    }
    for (let o of a) {
        if (e.outcome) break;
        let a = Tg(e.sides[o]);
        if (a.mon.hp <= 0) {
            if (o === 0 && t.kind === `move`) {
                let e = r.moveById.get(t.moveId);
                i.push({
                    t: `text`,
                    s: Ag(a, r) + `尚未出手，` + (e?.name ?? `招式`) + `取消。原因：先被對方擊倒。`
                });
            }
        } else Mg(e, o, o === 0 ? t : n, r, i);
    }
    if (!e.outcome) for (let t of [ 0, 1 ]) {
        let n = Tg(e.sides[t]);
        if (n.mon.hp <= 0 || !n.status) continue;
        let a = n.status === `burn` ? r.rules.burnChip : n.status === `poison` ? r.rules.poisonChip : 0;
        a > 0 && (n.mon.hp = Math.max(0, n.mon.hp - Math.max(1, Math.floor(n.stats.hp / a))), 
        i.push({
            t: `text`,
            s: Ag(n, r) + `因狀態受了傷`
        }), i.push(Og(t, e)), kg(t, e, i, r)), n.transformLeft > 0 && (--n.transformLeft, 
        n.transformLeft <= 0 && (n.transformId = null, n.shield = 0, i.push({
            t: `text`,
            s: Ag(n, r) + `恢復了原樣`
        })));
    }
    e.turn += 1;
    let c = [];
    if (e.outcome) i.push({
        t: `end`,
        outcome: e.outcome
    }); else for (let t of [ 0, 1 ]) Tg(e.sides[t]).mon.hp <= 0 && wg(e.sides[t]).length && c.push(t);
    return {
        events: i,
        needSwitch: c
    };
}

function Ig(e, t, n, r) {
    let i = [], a = e.sides[t];
    if (!wg(a).includes(n)) return [ {
        t: `text`,
        s: `換不了`
    } ];
    a.active = n;
    let o = Tg(a);
    return o.participated = !0, o.stages = xg(), i.push({
        t: `switch`,
        side: t,
        index: n
    }), i.push({
        t: `text`,
        s: `換上` + Ag(o, r)
    }), i;
}

function Lg(e, t, n) {
    let r = Tg(e.sides[t]), i = Tg(e.sides[+(t === 0)]), a = bg(r.mon, r.usedTransform ? [ r.transformId ?? `*` ] : [], n).filter(e => e.ok && !e.consumeItem);
    if (a.length && r.mon.hp * 2 < r.stats.hp) {
        let [t, n] = z(e.rng);
        if (e.rng = n, t < .45) return {
            kind: `transform`,
            transformId: a[0].id
        };
    }
    let o = r.mon.moves.map(e => n.moveById.get(e)).find(e => e && e.healPercent && e.id !== r.lastMove);
    if (o && r.mon.hp * 3 < r.stats.hp) return {
        kind: `move`,
        moveId: o.id
    };
    let s = Vr(n, i.mon).types, c = r.mon.moves[0], l = -1;
    for (let e of r.mon.moves) {
        let t = n.moveById.get(e);
        if (!t || t.power <= 0) continue;
        let r = t.power * Ia(t.type, s, n);
        r > l && (l = r, c = e);
    }
    return {
        kind: `move`,
        moveId: c
    };
}

function Rg(e, t, n, r, i) {
    let a = e => ({
        ok: !1,
        reason: e,
        chance: 0,
        steps: 0,
        cooldown: 0,
        items: [],
        babyId: 0
    });
    if (e.isEgg || t.isEgg) return a(`蛋還不能交給育幼師`);
    let o = Vr(i, e), s = Vr(i, t);
    if (!o.eggGroups.some(e => s.eggGroups.includes(e))) return a(`兩位夥伴的生活圈不重疊`);
    let c = i.tierById.get(o.tier), l = i.tierById.get(s.tier);
    if (!c || !l) return a(`階位資料缺少`);
    let u = Math.max(c.breed.affection, l.breed.affection);
    if (e.affection < u || t.affection < u) return a(`親密度還不夠`);
    if (e.breedCount >= c.breed.cap || t.breedCount >= l.breed.cap) return a(`已達到這階位的照顧次數上限`);
    if (n < e.breedReadyStep || n < t.breedReadyStep) return a(`還在休息`);
    let d = [ ...new Set([ ...c.breed.items, ...l.breed.items ]) ];
    for (let e of d) if ((r[e] ?? 0) < 1) return a(`缺少照顧用品`);
    return {
        ok: !0,
        chance: Math.min(c.breed.success, l.breed.success),
        steps: Math.max(c.breed.steps, l.breed.steps),
        cooldown: Math.max(c.breed.cooldownSteps, l.breed.cooldownSteps),
        items: d,
        babyId: o.babyId
    };
}

function zg(e, t, n, r, i, a) {
    let o = r, s;
    if ([s, o] = z(o), e.breedReadyStep = i + Math.ceil(n.cooldown * (s <= n.chance ? 1 : a.breed.failCooldownFactor)), 
    t.breedReadyStep = e.breedReadyStep, s > n.chance) return {
        success: !1,
        seed: o
    };
    e.breedCount += 1, t.breedCount += 1;
    let c = Bg(e, t, n.babyId, i + n.steps, o, a);
    return {
        egg: c.mon,
        success: !0,
        seed: c.seed
    };
}

function Bg(e, t, n, r, i, a) {
    let o = i, s;
    [s, o] = z(o);
    let c = e.personalityId;
    if (s >= a.breed.personalityFromA && s < a.breed.personalityFromA + a.breed.personalityFromB) c = t.personalityId; else if (s >= a.breed.personalityFromA + a.breed.personalityFromB) {
        let e;
        [e, o] = yo(o, a.personalities.length), c = a.personalities[e].id;
    }
    let l = [];
    for (let n of [ e, t ]) for (let e of n.traitIds) {
        if (l.includes(e) || l.length >= a.breed.maxTraits) continue;
        let t = a.traitById.get(e);
        if (!t) continue;
        let n = a.breed.traitChance[t.rarity] ?? 0, r;
        [r, o] = z(o), r <= n && l.push(e);
    }
    let u;
    if ([u, o] = z(o), u <= a.breed.mutationChance && l.length < a.breed.maxTraits) {
        let e;
        [e, o] = yo(o, a.traits.length);
        let t = a.traits[e].id;
        l.includes(t) || l.push(t);
    }
    let d = To(n, 1, a, o, {
        personalityId: c,
        traitIds: l,
        asEgg: !0,
        hatchAtStep: r
    });
    return {
        mon: d.mon,
        seed: d.seed
    };
}

var Vg = [ `none`, `shallow`, `deep`, `trench` ];

function Hg(e) {
    let t = Vg.indexOf(e);
    return t < 0 ? 0 : t;
}

function Ug(e, t) {
    let n = t.dive, r = Vr(t, e), i = e.traitIds.map(e => t.traitById.get(e)).filter(e => !!e);
    if (n.blockOverridesGrant && i.some(e => e.blocksDive)) return `none`;
    let a = r.types.slice(1).some(e => n.blockSecondary.includes(e)), o = r.types.includes(n.requiredType), s = i.some(e => e.grantDive);
    if ((a || !o) && !s) return `none`;
    let c = 0;
    if (o && !a) {
        c = Hg(n.baseTier);
        let e = n.deeperCombos.find(e => r.types.slice(1).includes(e.secondary));
        e && (c = Math.max(c, Hg(e.tier)));
    } else s && (c = Hg(`shallow`));
    c += n.stageBonus[String(r.stage)] ?? 0;
    let l = [ ...n.affection ].sort((e, t) => t.min - e.min).find(t => e.affection >= t.min);
    c += l?.bonus ?? 0, c += t.personalityById.get(e.personalityId)?.dive ?? 0;
    for (let e of i) c += e.dive ?? 0;
    return e.heldItemId && (c += t.itemById.get(e.heldItemId)?.effect.heldDive ?? 0), 
    c = Math.max(0, Math.min(Vg.length - 1, c)), Vg[c];
}

function Wg(e, t) {
    return t.dive.labels[Ug(e, t)] ?? Ug(e, t);
}

function Gg(e, t) {
    return Hg(e) >= Hg(t);
}

function Kg(e, t) {
    return t.quests.find(t => t.id === e)?.rewardItems ?? [];
}

function qg(e, t) {
    return Kg(e, t).map(e => (t.itemById.get(e.id)?.name ?? `謝禮`) + ` ×` + e.count).join(`、`);
}

function Jg(e, t) {
    let n = qg(e, t);
    return n ? `答應給你的謝禮是` + n + `。` : `這次沒有物品謝禮。`;
}

function Yg(e, t) {
    let n = Kg(e, t);
    return n.length ? [ `委託完成印章：已蓋上。`, ...n.map(e => `拿到了` + (t.itemById.get(e.id)?.name ?? `謝禮`) + ` ×` + e.count) ] : [ `委託完成印章：已蓋上。` ];
}

var Xg = [ {
    id: `quest_start`,
    name: `雨暮驛館的初遇`,
    desc: `雨停之後，晨露鎮的驛館燈還亮著。米穗在門口等一位剛上路的旅人，想先確認你和第一位夥伴都準備好了。`,
    goal: `在晨露鎮與新手嚮導米穗交談，確認同行夥伴。`,
    rewardTalk: `你來了。雨暮驛館的燈還亮著，這兩束鑄綁絲先收下，路上鍛造用得到。`,
    doneTalk: `驛館這邊安頓好了。接下來往南走，田埂路會有第一聲呼喚。`,
    place: `晨露鎮`,
    mapId: `bay-town`,
    person: `新手嚮導・米穗`,
    npcId: `mishu`
}, {
    id: `quest_field_call`,
    name: `田埂路的第一聲呼喚`,
    desc: `田埂路的草叢裡有野生萌伴的叫聲。米穗希望你親自走一趟，學會怎麼靠近、怎麼收服，而不是只聽別人轉述。`,
    goal: `走到田埂路，完成第一次野生收服。`,
    rewardTalk: `你把第一位野生夥伴帶回來了。這兩枚收服夾給路上用，記得先看隊伍的狀態。`,
    doneTalk: `第一聲呼喚你已經回應了。田務還在田埂邊，有農具的事想託付給你。`,
    place: `田埂路`,
    mapId: `field-route`,
    person: `新手嚮導・米穗`,
    npcId: `mishu`,
    unlockAfter: `quest_start`
}, {
    id: `quest_g1`,
    name: `巡田與農具的託付`,
    desc: `田務守著這片田。他願意把巡田的方法與一份赤銅原礦託付給能通過考驗的人，也會提醒附近的異狀。`,
    goal: `在田埂路找到田務，聽完託付並通過他的對戰。`,
    rewardTalk: `田巡完了。這幾塊赤銅原礦給你，農具的事也算有了交代。`,
    doneTalk: `田還是我在顧。你若再見到那個提鐵籠的人，不要跟他做買賣。`,
    place: `田埂路`,
    mapId: `field-route`,
    person: `田務`,
    npcId: `g1n`,
    unlockAfter: `quest_field_call`
}, {
    id: `quest_poach`,
    name: `暗巷裡的違規鐵籠`,
    desc: `田埂路暗處有人提著鐵籠，想把野生萌伴私下帶走販售。這不是委託買賣，而是要把被困住的夥伴救出來。`,
    goal: `找到籠販，阻止他把野生萌伴裝進鐵籠帶走。`,
    rewardTalk: `鐵籠打開了。這些萌伴不該被標價。你護住牠們，這份謝禮請收下。`,
    doneTalk: `籠販的事不能當作生意。之後若再看到鐵籠，先護住萌伴，再找鎮上的人。`,
    place: `田埂路`,
    mapId: `field-route`,
    person: `籠販`,
    npcId: `poach`,
    unlockAfter: `quest_g1`
}, {
    id: `quest_g9`,
    name: `礦洞深處的守望試煉`,
    desc: `礦洞北側晶洞有洞監守望。他要確認你和隊伍準備好了，才會進行這場高難度試煉。`,
    goal: `進入礦洞，在準備完成後接受洞監的守望試煉。`,
    rewardTalk: `試煉過了。這段礦洞是你和夥伴一起走完的，這份礦洞謝禮請收下。`,
    doneTalk: `晶洞還在。你已經通過守望試煉，可以回晨露鎮把這段路說給米穗聽。`,
    place: Rd,
    mapId: `cave-ore`,
    person: `洞監`,
    npcId: `g9n`,
    unlockAfter: `quest_poach`
}, {
    id: `quest_g2`,
    name: `潮岸路上的回聲`,
    desc: `第一章之後，潮岸路會傳來新的委託。現在道路尚未開放，先把這段預告記在手帖裡。`,
    goal: `等待潮岸路開放後，再去找岸守。`,
    rewardTalk: `潮岸的回聲還遠。這份謝禮先記著，等道路開放再正式交付。`,
    doneTalk: `潮岸路的委託已經記下。`,
    place: `潮岸路`,
    mapId: `coast-route`,
    person: `岸守`,
    npcId: `g2n`,
    unlockAfter: `quest_g9`,
    later: !0
}, {
    id: `quest_g3`,
    name: `珊瑚埠的潮聲約定`,
    desc: `珊瑚埠的潮聲約定屬於後續旅程。現在只保留名稱與方向，不開放接取。`,
    goal: `等待珊瑚埠開放。`,
    rewardTalk: `珊瑚埠的約定還沒到交付的時候。`,
    doneTalk: `珊瑚埠的約定已經完成。`,
    place: `珊瑚埠`,
    mapId: `coral-town`,
    person: `潮務`,
    npcId: `g3n`,
    unlockAfter: `quest_g2`,
    later: !0
}, {
    id: `quest_g4`,
    name: `燈市鼓鳴前的夜路`,
    desc: `鼓鳴夜市的燈還未點起。這項委託會在後續版本開放，現在不能接取。`,
    goal: `等待鼓鳴夜市開放。`,
    rewardTalk: `夜市的燈還沒亮，這份委託先不要交付。`,
    doneTalk: `鼓鳴夜市的夜路已經走完。`,
    place: `鼓鳴夜市`,
    mapId: `lantern-town`,
    person: `燈正`,
    npcId: `g4n`,
    unlockAfter: `quest_g3`,
    later: !0
}, {
    id: `quest_g5`,
    name: `翠嶺森林的林間試煉`,
    desc: `翠嶺森林仍在迷霧後面。林間試煉會在後續版本開放。`,
    goal: `等待翠嶺森林開放。`,
    rewardTalk: `森林的試煉尚未開放。`,
    doneTalk: `翠嶺森林的林間試煉已經完成。`,
    place: `翠嶺森林`,
    mapId: `forest-path`,
    person: `嶺守`,
    npcId: `g5n`,
    unlockAfter: `quest_g4`,
    later: !0
}, {
    id: `quest_g10`,
    name: `鹽岸盡頭的最後一問`,
    desc: `鹽岸盡頭的提問屬於更後面的旅程。第一章試玩不會開放這項委託。`,
    goal: `等待鹽岸開放。`,
    rewardTalk: `鹽岸的提問還沒開始。`,
    doneTalk: `鹽岸盡頭的提問已經完成。`,
    place: `鹽礁`,
    mapId: `salt-isle`,
    person: `鹽長`,
    npcId: `g10n`,
    unlockAfter: `quest_g5`,
    later: !0
} ], Zg = Xg.map(e => e.id), Qg = [ `quest_start`, `quest_field_call`, `quest_g1`, `quest_poach`, `quest_g9` ];

function X(e, t) {
    return e.flags.includes(t);
}

function $g(e, t) {
    e.flags.includes(t) || e.flags.push(t);
}

function e_(e) {
    return `quest_accept_` + e;
}

function t_(e) {
    return `quest_claim_` + e;
}

function n_(e) {
    return Xg.find(t => t.id === e);
}

function r_(e, t) {
    return t === `quest_start` ? X(e, `partner_ready`) || e.party.length > 0 : t === `quest_field_call` ? X(e, `caught_wild`) || e.caught.length > 1 : t === `quest_g1` ? e.beaten.includes(`g1`) : t === `quest_poach` ? e.beaten.includes(`poach1`) : t === `quest_g9` ? e.beaten.includes(`g9`) : t === `quest_g2` ? e.beaten.includes(`g2`) : t === `quest_g3` ? e.beaten.includes(`g3`) : t === `quest_g4` ? e.beaten.includes(`g4`) : t === `quest_g5` ? e.beaten.includes(`g5`) : t === `quest_g10` && e.beaten.includes(`g10`);
}

function i_(e, t) {
    return t.later && !X(e, `chapter1_reported`) && !X(e, `chapter1_ending_closed`) || t.later ? !1 : t.unlockAfter ? Z(e, t.unlockAfter) === `已完成` : X(e, `partner_ready`) || e.party.length > 0 || !!e.quests[t.id];
}

function Z(e, t) {
    let n = n_(t);
    return !e || !n ? `未開放` : e.quests[t]?.done || X(e, t_(t)) ? `已完成` : !i_(e, n) && !X(e, e_(t)) ? `未開放` : r_(e, t) && (X(e, e_(t)) || t === `quest_start` || t === `quest_field_call`) ? `可交付` : X(e, e_(t)) || (t === `quest_start` || t === `quest_field_call`) && i_(e, n) ? `進行中` : i_(e, n) ? `可接` : `未開放`;
}

function a_(e) {
    return Xg.map(t => ({
        quest: t,
        state: Z(e, t.id)
    }));
}

function o_(e) {
    return !!e && Qg.every(t => Z(e, t) === `已完成`);
}

function s_(e, t, n) {
    let r = n === `可交付` ? u_(t) : {
        place: t.place,
        mapId: t.mapId,
        person: t.person
    };
    return {
        goal: n === `可交付` ? `回去找${r.person}交付「${t.name}」。` : t.goal,
        place: r.place,
        person: r.person,
        nav: c_(e, {
            ...t,
            mapId: r.mapId,
            place: r.place,
            person: r.person
        })
    };
}

function c_(e, t) {
    let n = e?.map ?? ``;
    return n === t.mapId ? `就在${t.place}，去找${t.person}。` : t.mapId === `field-route` && n === `bay-town` ? `從晨露鎮往南，沿石板路進入田埂路。` : t.mapId === `cave-ore` && n === `field-route` ? `走田埂路東側支路往北，進入礦洞。` : t.mapId === `cave-ore` && n === `bay-town` ? `先往南到田埂路，再走東側支路往北進入礦洞。` : t.mapId === `bay-town` && n === `cave-ore` ? `先離開礦洞回到田埂路，再往北回晨露鎮。` : t.mapId === `bay-town` && n === `field-route` ? `沿田埂路往北，回到晨露鎮。` : t.mapId === `field-route` && n === `cave-ore` ? `先離開礦洞，回到田埂路。` : `前往${t.place}，尋找${t.person}。`;
}

function l_(e) {
    if (!e) return null;
    let t = a_(e).find(e => e.state === `可交付` || e.state === `進行中` || e.state === `可接`);
    if (!t) return o_(e) && !X(e, `chapter1_ending_closed`) ? {
        title: `下一個主線目標`,
        name: `第一章試玩版結局`,
        goal: `打開第一章試玩版結局，查看這段旅程的成果。`,
        place: `晨露鎮`,
        mapId: `bay-town`,
        person: `新手嚮導・米穗`,
        nav: `回到晨露鎮，或在通過試煉後查看結局。`
    } : null;
    let n = t.state === `可交付`, r = n ? u_(t.quest) : t.quest;
    return {
        title: `下一個主線目標`,
        name: t.quest.name,
        goal: n ? `回去找${r.person}交付「${t.quest.name}」。` : t.quest.goal,
        place: r.place,
        mapId: r.mapId,
        person: r.person,
        nav: c_(e, {
            ...t.quest,
            mapId: r.mapId,
            place: r.place,
            person: r.person
        })
    };
}

function u_(e) {
    return e.id === `quest_field_call` || e.id === `quest_poach` || e.id === `quest_g9` ? {
        place: `晨露鎮`,
        mapId: `bay-town`,
        person: `新手嚮導・米穗`
    } : e.id === `quest_g1` ? {
        place: `田埂路`,
        mapId: `field-route`,
        person: `田務`
    } : {
        place: e.place,
        mapId: e.mapId,
        person: e.person
    };
}

function d_(e, t) {
    if (Z(e, t) !== `可接` && Z(e, t) !== `進行中`) return !1;
    $g(e, e_(t));
    let n = e.quests[t] ?? {
        step: 0,
        done: !1
    };
    return e.quests[t] = n, !0;
}

function f_(e, t, n) {
    if (Z(e, t) !== `可交付`) return [];
    let r = n_(t), i = n.quests.find(e => e.id === t);
    if (!r) return [];
    $g(e, t_(t)), $g(e, e_(t)), e.quests[t] = {
        step: i?.steps.length ?? 1,
        done: !0
    };
    let a = [ r.rewardTalk, Jg(t, n) ];
    i?.rewardFlag && $g(e, i.rewardFlag);
    for (let t of i?.rewardItems ?? []) Ds(e, t.id, t.count);
    return a.push(...Yg(t, n)), i?.rewardSkill && !e.skills.includes(i.rewardSkill) && e.skills.push(i.rewardSkill), 
    a;
}

function p_(e) {
    e.flags ??= [], e.quests ??= {}, e.beaten ??= [];
    let t = X(e, e_(`quest_field_call`)) || X(e, e_(`quest_g1`)) || X(e, e_(`quest_poach`)), n = Z(e, `quest_field_call`) === `可交付` || Z(e, `quest_g1`) === `可交付` || Z(e, `quest_poach`) === `可交付`, r = Z(e, `quest_field_call`) === `已完成` || e.beaten.includes(`g1`) || e.beaten.includes(`poach1`), i = X(e, e_(`quest_g9`)) || Z(e, `quest_g9`) === `可交付` || Z(e, `quest_g9`) === `已完成` || e.beaten.includes(`g9`) || e.map === `cave-ore` || X(e, `entered_cave`) || X(e, `read_cave_sign`) || X(e, `visited:大礦洞`) || (e.quests.quest_g9?.step ?? 0) > 0 || !!e.quests.quest_g9?.done;
    return (t || n || r || i) && $g(e, `visited:field-route`), i && $g(e, `visited:cave-ore`), 
    e;
}

function m_(e) {
    e.flags ??= [], e.quests ??= {}, e.beaten ??= [], e.map && (e.map = zd(e.map), $g(e, `visited:` + e.map)), 
    e.flags.includes(`visited:大礦洞`) && $g(e, `visited:cave-ore`), p_(e);
    for (let t of Xg) {
        let n = e.quests[t.id] ?? {
            step: 0,
            done: !1
        };
        n.done || t.id === `quest_start` && X(e, `partner_ready`) && n.done || t.id === `quest_g1` && e.beaten.includes(`g1`) && n.done || t.id === `quest_g9` && e.beaten.includes(`g9`) && (n.done || X(e, `chapter1_reported`)) || t.id === `quest_g2` && e.beaten.includes(`g2`) || t.id === `quest_g3` && e.beaten.includes(`g3`) || t.id === `quest_g4` && e.beaten.includes(`g4`) || t.id === `quest_g5` && e.beaten.includes(`g5`) || t.id === `quest_g10` && e.beaten.includes(`g10`) || X(e, t_(t.id)) ? (e.quests[t.id] = {
            step: Math.max(1, n.step),
            done: !0
        }, $g(e, t_(t.id)), $g(e, e_(t.id))) : n.done && (e.quests[t.id] = {
            step: Math.max(1, n.step),
            done: !0
        }, $g(e, t_(t.id)));
    }
    return X(e, `chapter1_reported`) && $g(e, `chapter1_ending_closed`), e;
}

function h_(e, t) {
    $g(e, `visited:` + t);
}

function g_(e, t, n) {
    let r = [];
    t.kind === `flag` && !e.flags.includes(t.id) && e.flags.push(t.id);
    for (let i of n.quests) {
        if (Zg.includes(i.id)) continue;
        let n = e.quests[i.id] ?? {
            step: 0,
            done: !1
        };
        if (n.done) {
            e.quests[i.id] = n;
            continue;
        }
        let a = i.steps[n.step];
        if (a && a.on === t.kind && a.id === t.id && (n.step += 1, r.push(a.text), n.step >= i.steps.length)) {
            n.done = !0, i.rewardFlag && !e.flags.includes(i.rewardFlag) && e.flags.push(i.rewardFlag);
            for (let t of i.rewardItems ?? []) Ds(e, t.id, t.count);
            i.rewardSkill && !e.skills.includes(i.rewardSkill) && e.skills.push(i.rewardSkill);
        }
        e.quests[i.id] = n;
    }
    return r;
}

function __(e, t, n = 0) {
    let r = Vr(t, e), i = Hr(e, t), a = t.personalityById.get(e.personalityId), o = r.ride?.kind ?? `none`;
    return {
        name: r.name,
        level: e.level,
        tier: Mo(r, t),
        types: r.types.map(e => t.typeById.get(e)?.name ?? e),
        personality: a?.name ?? `不明`,
        personalityFlavor: a?.flavor ?? ``,
        traits: e.traitIds.map(e => {
            let n = t.traitById.get(e), r = n ? t.rarityById.get(n.rarity) : void 0;
            return {
                name: n?.name ?? e,
                rarity: r?.name ?? ``,
                color: r?.color ?? `#666`,
                polarity: n?.polarity ?? `positive`
            };
        }),
        dive: Wg(e, t),
        ride: t.ride.labels[o] ?? o,
        affection: e.affection,
        stats: t.stats.map(e => ({
            id: e.id,
            label: e.name,
            value: i[e.id]
        })),
        moves: e.moves.map(e => t.moveById.get(e)?.name ?? e),
        epithet: r.epithet,
        isEgg: !!e.isEgg,
        hatchNote: e.isEgg ? `再走 ` + Math.max(0, (e.hatchAtStep ?? n) - n) + ` 步孵化` : ``
    };
}

function v_() {
    return location.protocol === `http:` || location.protocol === `https:` ? `` : localStorage.getItem(`mengshou:http`) || `http://127.0.0.1:8788`;
}

function y_(e) {
    return `bantu.` + e;
}

function b_(e) {
    return S_() + `/ws`;
}

function x_(e, t) {
    return S_() + `/ws/room?code=` + encodeURIComponent(e);
}

function S_() {
    return location.protocol === `http:` || location.protocol === `https:` ? `${location.protocol === `https:` ? `wss` : `ws`}://${location.host}` : (localStorage.getItem(`mengshou:server`) || `ws://127.0.0.1:8788`).replace(/\/$/, ``);
}

var C_ = class {
    ws;
    constructor(e, t, n, r) {
        this.ws = r ? new WebSocket(e, r) : new WebSocket(e), this.ws.onmessage = e => {
            let n = e => {
                try {
                    t(JSON.parse(e));
                } catch {}
            };
            typeof e.data == `string` ? n(e.data) : e.data instanceof Blob && e.data.text().then(n);
        }, this.ws.onclose = () => n();
    }
    send(e) {
        this.ws.readyState === WebSocket.OPEN ? this.ws.send(JSON.stringify(e)) : this.ws.addEventListener(`open`, () => this.ws.send(JSON.stringify(e)), {
            once: !0
        });
    }
    close() {
        this.ws.close();
    }
};

function w_(e) {
    return e ?? localStorage;
}

function T_(e) {
    return `bantu:v52:story:` + encodeURIComponent(String(e));
}

function E_(e) {
    return T_(e) + `:bak`;
}

function D_(e) {
    return T_(e) + `:seq`;
}

function O_(e) {
    return T_(e) + `:premigrate`;
}

function M_(e) {
    try {
        let t = JSON.parse(e);
        return t.formatVersion !== 2 || !t.flags?.includes(`visited:` + t.map);
    } catch {
        return !1;
    }
}

function N_(e) {
    let t = e.instanceId || e.uid;
    return e.uid = e.uid || t, e.instanceId = t, e;
}

function P_(e) {
    e.skills ??= [], e.box ??= [], e.flags ??= [], e.quests ??= {}, e.daycare ??= [], 
    e.party = (e.party ?? []).map(N_), e.box = e.box.map(N_), e.daycare = e.daycare.map(N_), 
    e.daycareEgg &&= N_(e.daycareEgg), e.pendingOverflow &&= N_(e.pendingOverflow), 
    e.dir ??= `down`, e.settledEncounters ??= [], e.phoneLines ??= [], e.playerNickname = Fc(e.playerNickname || e.playerName), 
    e.playerName = e.playerNickname, e.playerAppearance = Lc(e.playerAppearance), e.formatVersion = 2, 
    e.saveSeq ??= 0, e.reputationRank ??= 0, e.catchTries ??= {}, e.bondTries ??= {}, 
    e.riding = !!e.riding, e.playMs = Math.max(0, e.playMs ?? 0), e.bondMoves ??= [], 
    e.forageKeys ??= [], e.regionSeen ??= {}, e.journey && (e.journey.metAt ??= {}, 
    e.journey.marks ??= []);
    for (let [t, n] of Object.entries(e.items ?? {})) n > 0 && !e.flags.includes(`seen-item:` + t) && e.flags.push(`seen-item:` + t);
    let t = new Set;
    for (let n of [ ...e.party, ...e.box, ...e.daycare ]) n.isEgg || t.add(n.speciesId);
    for (let n of t) e.seen.includes(n) || e.seen.push(n), e.caught.includes(n) || e.caught.push(n);
    return m_(e);
}

function F_(e) {
    if (!e) return null;
    try {
        let t = JSON.parse(e);
        return t.version !== 1 || !Array.isArray(t.party) ? null : t;
    } catch {
        return null;
    }
}

function safeSequence52(value) {
    if (typeof value !== 'string' && typeof value !== 'number') return 0;
    const n = Number(value);
    return Number.isSafeInteger(n) && n >= 0 && n < Number.MAX_SAFE_INTEGER ? n : 0;
}

function I_(raw, slot) {
    // Parse each candidate independently. A damaged object can be valid JSON
    // but still fail migration. Never rotate that object into the backup.
    try {
        const data = F_(raw);
        if (!data || (slot != null && data.slot != null && String(data.slot) !== String(slot))) return null;
        data.slot ??= slot;
        if (!Array.isArray(data.seen) || !Array.isArray(data.caught) ||
            !data.items || typeof data.items !== 'object' || Array.isArray(data.items) ||
            ['flags','skills','beaten','box','daycare'].some(k => data[k] != null && !Array.isArray(data[k]))) return null;
        // Pr() rebuilds these lists immediately after loading, before the menu.
        const pets = [...data.party, ...data.box ?? [], ...data.daycare ?? []];
        if (data.daycareEgg) pets.push(data.daycareEgg);
        if (data.pendingOverflow) pets.push(data.pendingOverflow);
        if (pets.some(pet => !pet || typeof pet !== 'object' || Array.isArray(pet) ||
            ['moves','learnedSkillIds','equippedSkillIds'].some(k => pet[k] != null && !Array.isArray(pet[k])))) return null;
        data.saveSeq = safeSequence52(data.saveSeq);
        return P_(data);
    } catch {
        return null;
    }
}

function L_(slot, storage) {
    const db = w_(storage);
    // Capture the sequence at load time, never at the next save. This lets a
    // restored backup advance the slot while still rejecting a newer tab.
    const serial = R_(slot, db), raw = db.getItem(T_(slot));
    const data = I_(raw, slot);
    if (data) {
        data.saveSeq = Math.max(data.saveSeq, serial);
        return {data, source:'main', corrupt:false};
    }
    const baseline = Math.max(serial, safeSequence52(F_(raw)?.saveSeq));
    let corrupt = raw != null;
    for (const key of [E_(slot), O_(slot)]) {
        const text = db.getItem(key);
        if (text == null) continue;
        corrupt = true;
        const backup = I_(text, slot);
        if (!backup) continue;
        const restoredFrom = backup.saveSeq;
        backup.saveSeq = Math.max(restoredFrom, baseline);
        return {data:backup, source:'backup', corrupt:true, restoredFrom};
    }
    return {data:null, source:'none', corrupt, baseline};
}

function R_(e, t) {
    return safeSequence52(t.getItem(D_(e)));
}

// Preserve the original slot contract and keep partial writes recoverable.
function z_(e,t,n) {
    let store,seq=n??e.saveSeq??0,reason="quota";
    const slot=e.slot,main=T_(slot),serial=D_(slot),before=new Map(),writes=new Map();
    try {
        store=w_(t);
        for(const key of [main,E_(slot),O_(slot),serial])before.set(key,store.getItem(key));
        const raw=before.get(main),old=I_(raw,slot);
        const seen=Math.max(R_(slot,store),old?.saveSeq??safeSequence52(F_(raw)?.saveSeq));
        if(seen>seq)return {ok:false,reason:"stale",seq:seen};
        const next=seq+1,savedAt=Date.now();
        const candidate=P_(JSON.parse(JSON.stringify({...e,saveSeq:next,savedAt,formatVersion:2})));
        const value=JSON.stringify(candidate);
        if(old&&M_(raw)&&!before.get(O_(slot)))writes.set(O_(slot),raw);
        if(old)writes.set(E_(slot),raw);
        writes.set(main,value);writes.set(serial,String(next));
        for(const [k,v] of before)if(store.getItem(k)!==v)return {ok:false,reason:"stale",seq};
        for(const [k,v] of writes)store.setItem(k,v);
        reason="verify";
        const saved=I_(store.getItem(main),slot);
        if(!saved||saved.saveSeq!==next||saved.party.length!==candidate.party.length||
           [...writes].some(([k,v])=>store.getItem(k)!==v))throw Error('save readback');
        Object.assign(e,{saveSeq:next,savedAt,formatVersion:2});
        return {ok:true,seq:next};
    } catch {
        // A failed quota or read-back check may leave only part of the batch written.
        for(const [k,v] of [...writes].reverse()){
            try{
                if(store.getItem(k)!==v)continue;
                const previous=before.get(k);
                if(previous==null)store.removeItem?.(k);else store.setItem(k,previous);
            }catch{}
        }
        return {ok:false,reason,seq};
    }
}

var B_ = [ {
    id: `left_town`,
    text: `出鎮`
}, {
    id: `entered_grass`,
    text: `進草叢`
}, {
    id: `encountered`,
    text: `遭遇`
}, {
    id: `caught_wild`,
    text: `收服成功`
}, {
    id: `viewed_party`,
    text: `查看隊伍`
} ], V_ = `沿石板路往南，去田埂路找第一隻野生萌伴`;

function H_(e) {
    if (!e) return 0;
    let t = 0;
    for (let n of B_) {
        if (!e.flags.includes(n.id)) break;
        t += 1;
    }
    return t;
}

function U_(e) {
    if (!e || e.tutorialSkip) return ``;
    let t = H_(e);
    return t >= B_.length ? `` : t === 0 ? V_ : t === 1 ? `走進草叢，尋找野生萌伴` : t === 2 ? `草叢裡會遇見野生萌伴` : t === 3 ? `削弱之後再嘗試收服，失敗或離開都可以再試` : `打開隊伍，查看剛同行的萌伴`;
}

function W_(e, t) {
    e.flags.includes(t) || e.flags.push(t);
}

var G_ = [ `你回來了。路上有沒有先顧好身邊的夥伴？`, `礦洞這一段，你和夥伴一起走完了。`, `十種信物只能靠擊敗十城最強宮主取得，無法自行打造。`, `之後可以繼續在晨露鎮、田埂路和礦洞自由探索。` ], K_ = `礦洞到了。南口西側有警告牌，北側晶洞有洞監。`;

function q_(e) {
    return e.party.filter(e => !e.isEgg && e.hp > 0).length;
}

function J_(e) {
    return Math.max(1, ...e.party.filter(e => !e.isEgg).map(e => e.level));
}

function Y_(e, t) {
    let n = q_(e), r = e.party.filter(e => !e.isEgg).length, i = J_(e);
    return `隊伍狀態：可戰鬥 ${n}／${r}，最高等級 ${i}。${i < t || n < r ? `隊伍還有需要先準備的地方。` : `隊伍狀態可以應戰，但仍請小心。`}`;
}

function X_(e, t, n) {
    return e === `mishu` ? Z_(t, n) : e === `g1n` ? Q_(t, n) : e === `poach` ? $_(t) : e === `g9n` ? e1(t) : e === `nanny` ? t1(t) : {
        lines: []
    };
}

function Z_(e, t) {
    let n = Z(e, `quest_start`);
    if ((n === `可接` || n === `進行中` || n === `可交付`) && (d_(e, `quest_start`), Z(e, `quest_start`) === `可交付`)) return {
        lines: f_(e, `quest_start`, t),
        claimId: `quest_start`
    };
    let r = Z(e, `quest_field_call`);
    return r === `可接` ? (d_(e, `quest_field_call`), {
        lines: [ `雨停了。田埂路的草叢裡有第一聲呼喚，你願意親自走一趟嗎？`, `委託已接下：田埂路的第一聲呼喚。` ],
        acceptId: `quest_field_call`
    }) : r === `進行中` ? {
        lines: [ `田埂路就在鎮東。走進草叢，先削弱野生萌伴，再決定怎麼收服。` ]
    } : r === `可交付` ? {
        lines: f_(e, `quest_field_call`, t),
        claimId: `quest_field_call`
    } : Z(e, `quest_poach`) === `可交付` ? {
        lines: [ `鐵籠的事我聽說了。萌伴不是貨物。`, ...f_(e, `quest_poach`, t) ],
        claimId: `quest_poach`
    } : Z(e, `quest_g9`) === `可交付` ? {
        lines: [ `你從礦洞回來了。這段路，我記在手帖上。`, `若想重看新手教學，可以打開手帖，不看也能繼續走。`, ...f_(e, `quest_g9`, t) ],
        claimId: `quest_g9`
    } : Z(e, `quest_start`) === `已完成` && r === `已完成` ? {
        lines: [ n_(`quest_field_call`)?.doneTalk ?? `路上小心。` ]
    } : {
        lines: [ `我是晨露鎮的新手嚮導米穗。手帖裡可以重看新手教學。` ]
    };
}

function Q_(e, t) {
    let n = Z(e, `quest_g1`), r = [];
    return n === `未開放` ? r.push(`草叢裡有野生萌伴。往南走，就是雙晶礦洞入口。`) : n === `可接` ? (d_(e, `quest_g1`), 
    r.push(`田埂是我在顧的。農具和巡田的方法，我想託付給走得穩的人。`, `委託已接下：巡田與農具的託付。`, `附近有可疑的籠販出沒。他提著鐵籠，想把野生萌伴私下帶走。不要跟他做買賣。`, `現在就可以比一場，不必再談一次。`)) : n === `進行中` ? r.push(`巡田的託付還在。要比一場，我才放心把農具的事交給你。`, `另外提醒你：附近有可疑籠販出沒，鐵籠裡不該有任何萌伴。`) : n === `可交付` ? r.push(...f_(e, `quest_g1`, t)) : r.push(n_(`quest_g1`)?.doneTalk ?? `田還是我在顧的。`), 
    {
        lines: r,
        acceptId: n === `可接` ? `quest_g1` : void 0,
        challenge: n === `可接` || n === `進行中` ? `g1` : void 0
    };
}

function $_(e) {
    let t = Z(e, `quest_poach`);
    return t === `未開放` ? {
        lines: [ `……這裡沒你的事。` ]
    } : t === `可接` || t === `進行中` ? (d_(e, `quest_poach`), {
        lines: [ `這籠子裡的，我打算私下帶走。價錢好談。`, `我收籠是想把落單的萌伴帶走換錢，不是來救人。`, `野生萌伴不是貨物，也不能違規囤積或私下販賣。救援要交給鎮上，不能私下買賣。`, `你若要護住牠們，就先阻止我。` ],
        acceptId: `quest_poach`,
        challenge: `poach1`
    }) : t === `可交付` ? {
        lines: [ `籠子空了。這事不該再發生。回去告訴鎮上的人，萌伴不是拿來賣的。` ]
    } : {
        lines: [ `……我不會再提著鐵籠出現在這條路上。` ]
    };
}

function e1(e) {
    let t = Z(e, `quest_g9`);
    return e.beaten.includes(`g9`) || t === `可交付` || t === `已完成` ? t === `可交付` ? {
        lines: [ `試煉過了。回晨露鎮向米穗回報吧。` ]
    } : {
        lines: [ `晶洞還在。你已經通過守望試煉，可以繼續在洞裡探索。` ]
    } : t === `未開放` ? {
        lines: [ `晶洞還早。先把田埂路上的委託走完，再來接受守望試煉。` ]
    } : (t === `可接` && d_(e, `quest_g9`), {
        lines: [ `要通過我的考驗，才算走完這段礦洞。`, `這是高難度試煉。建議先確認隊伍等級與體力。`, `你可以接受挑戰，也可以先去準備，暫不開戰。` ],
        acceptId: t === `可接` ? `quest_g9` : void 0,
        challenge: `g9`
    });
}

function t1(e) {
    let t = Z(e, `quest_g9`);
    return t === `進行中` || t === `可接` ? {
        lines: [ `我是晨露鎮的育幼師。`, `洞監的試煉比較難。出發前讓我幫整隊恢復體力，也看看最高等級夠不夠。`, Y_(e, 12) ]
    } : t === `已完成` ? {
        lines: [ `我是晨露鎮的育幼師。`, `礦洞那段路走完了。隊伍累了就回來，我一樣免費幫你們恢復。` ]
    } : {
        lines: [ `我是晨露鎮的育幼師。`, `我可以免費幫整隊萌伴回復體力，並消除異常狀態。` ]
    };
}

function n1(e, t) {
    return t === `g1` && Z(e, `quest_g1`) === `可交付` ? [ `田務點了點頭。巡田與農具的託付可以交付了。` ] : t === `poach1` ? [ `鐵籠打開後，你才看清裡面不是貨物，是被關住的野生萌伴。`, `圖利的人可以把生命標價，但伴途不允許這種買賣。`, `回晨露鎮告訴米穗，這件事已經阻止。` ] : t === `g9` ? [ `洞監讓出晶洞前的路。`, `這段守望試煉，是你和夥伴一起通過的。` ] : [];
}

var r1 = [ {
    id: `bay-town`,
    name: `晨露鎮`,
    x: 70,
    y: 78,
    open: !0,
    links: [ `field-route` ]
}, {
    id: `field-route`,
    name: `田埂路`,
    x: 190,
    y: 78,
    open: !0,
    links: [ `bay-town`, `cave-ore` ]
}, {
    id: `cave-ore`,
    name: `礦洞`,
    x: 310,
    y: 78,
    open: !0,
    links: [ `field-route` ]
}, {
    id: `forest-path`,
    name: `翠嶺森林`,
    x: 130,
    y: 168,
    open: !1,
    links: [ `field-route` ]
}, {
    id: `lantern-town`,
    name: `鼓鳴夜市`,
    x: 250,
    y: 168,
    open: !1,
    links: [ `field-route` ]
} ];

function i1(e, t) {
    let n = r1.find(e => e.id === t);
    return !n || !n.open ? `未開放（後續版本）` : e?.flags.includes(`visited:` + t) || e?.map === t ? `已探索` : `未抵達`;
}

function a1(e) {
    return r1.map(t => ({
        ...t,
        state: i1(e, t.id)
    }));
}

var o1 = `第一章試玩版結局`;

function s1(e) {
    return !!e && e.beaten.includes(`g9`) && o_(e) && !e.flags.includes(`chapter1_ending_closed`);
}

function c1(e, t) {
    let n = e.party.filter(e => !e.isEgg).map(e => B(e, t)), r = Math.max(0, ...e.party.filter(e => !e.isEgg).map(e => e.level)), i = a_(e).filter(e => e.state === `已完成`).length;
    return {
        traveler: e.playerNickname || e.playerName || `旅人`,
        companions: n.join(`、`) || `尚無同行萌伴`,
        topLevel: String(r),
        seen: String(e.seen.length),
        caught: String(e.caught.length),
        quests: String(i)
    };
}

function l1(e, t) {
    let n = c1(e, t);
    return [ o1, `旅人名稱：${n.traveler}`, `同行萌伴：${n.companions}`, `最高等級：${n.topLevel}`, `已見圖鑑數：${n.seen}`, `已收服數：${n.caught}`, `完成委託數：${n.quests}` ].join(`\n`);
}

var u1 = [ {
    name: `翠嶺森林`,
    text: `林道還在迷霧後面，後續章節才會開放。`
}, {
    name: `鼓鳴夜市`,
    text: `夜市的鼓聲還遠，後續章節才會開放。`
} ], d1 = {
    up: [ 0, -1 ],
    down: [ 0, 1 ],
    left: [ -1, 0 ],
    right: [ 1, 0 ]
}, f1 = 285, p1 = 38, m1 = 650, h1 = 320, g1 = 480, _1 = 720, v1 = 550, y1 = 650, b1 = `旅人`, x1 = `Cubic11, "WenQuanYi Micro Hei", "Noto Sans TC", "PingFang TC", "Microsoft JhengHei", sans-serif`;

function S1(e) {
    return !e || e === `試玩` ? b1 : Fc(e);
}

function Q(e) {
    return e.replace(/[&<>"]/g, e => ({
        "&": `&amp;`,
        "<": `&lt;`,
        ">": `&gt;`,
        '"': `&quot;`
    }[e] ?? e)).replace(/\u0027/g, `&#39;`);
}

var C1 = class {
    ui;
    db;
    slot;
    save=null;
    region=null;
    mode=`title`;
    sceneReady=!1;
    loadGate=`off`;
    loadToken=0;
    worldWanted=!1;
    pendingScene=null;
    sceneTask=null;
    dir=`down`;
    frame=0;
    lastTs=0;
    timeMs=0;
    face=1;
    faceTarget=1;
    followX=0;
    followY=0;
    follow=af(16, 12, `down`, {
        open: () => !0
    });
    trail=[];
    settleAge=9999;
    turnAge=9999;
    rideMotion=null;
    defeatShow=null;
    catchResult=null;
    catchNick=``;
    interactHop=0;
    skillAsk=!1;
    mateAsk=``;
    scoutRows=null;
    skillGranted=!1;
    idleCueAt=0;
    terrainSaid=``;
    soloChat=!1;
    pendingDefeat=[];
    walkStride=0;
    stepParity=0;
    stepFoot=0;
    cageShow=null;
    rhythm=null;
    catchNote=``;
    battleBanner=``;
    battleBannerMs=0;
    lowHpCued=!1;
    shownExp=0;
    curtain=null;
    trackFold=!1;
    trackSeen=!1;
    trackShownAt=0;
    backLock=!1;
    tapMode=`turn`;
    faceLock=Xi();
    followFace=Xi();
    catchFailNote=[];
    guideOffer=!1;
    typeLesson=``;
    newAsk=!1;
    forfeitAsk=!1;
    catchAsk=``;
    lastCatchTool=``;
    talkLog=[];
    talkReview=!1;
    skillMotion=null;
    saveLockUntil=0;
    riverCue=0;
    rhythmReady=!1;
    battleLog=[];
    lastMoveName=``;
    showBattleLog=!1;
    saveFault=``;
    pickLock=!1;
    heldNotes=[];
    dust=[];
    battleSeq=0;
    battleId=``;
    settledBattles=new Set;
    settleCard=null;
    lungeSide=null;
    lungeAge=9999;
    hitSide=null;
    hitAge=9999;
    lines=[];
    chars=0;
    after=null;
    busy=!1;
    moveWait=0;
    viewX=0;
    viewY=0;
    walkFromX=0;
    walkFromY=0;
    walkAge=9999;
    walkSpan=f1;
    runHeld=!1;
    runLock=!1;
    stoppedAt=0;
    dexQuery=``;
    dexType=``;
    dexStatus=`all`;
    bagTab=`全部`;
    bagSort=`名稱`;
    bagQuery=``;
    bagPins=Cs();
    forgeSource=``;
    mapPick=``;
    questTrack=``;
    textSpeed=sc();
    quality=lc();
    shakeOn=dc();
    reportNote=``;
    dexPick=1;
    dexScroll=0;
    dexBodyScroll=0;
    dexDetailOpen=!1;
    challengeAsk=``;
    mineAsk=!1;
    mineExit=null;
    itemAsk=``;
    starNote=``;
    typeHintShown=!1;
    camX=0;
    camY=0;
    charClock=0;
    grassBurst=0;
    battleFade=0;
    shownHp=[ 0, 0 ];
    hpFrom=[ 0, 0 ];
    hpTo=[ 0, 0 ];
    hpAge=1;
    floats=[];
    fxKind=`mote`;
    moveFxKind=null;
    moveFxSide=0;
    moveFxSeed=1;
    moveFxAge=9999;
    movePhase=`travel`;
    moveStyle=`shot`;
    paused=!1;
    resumed=!1;
    mapFade=0;
    banner=``;
    bannerMs=0;
    bang=0;
    blocked=0;
    lastBump=0;
    stepCue=0;
    followerHappy=0;
    notice=``;
    gainItem=``;
    gainText=``;
    gainMs=0;
    noticeMs=0;
    catchLock=!1;
    encounterId=``;
    pace=Kc();
    fxMode=Xd();
    bondBeats=0;
    beatHits=0;
    bondOffer=`food`;
    beatAt=0;
    floatTag=``;
    pendingCatch=null;
    pendingEvolve=null;
    skillOffers=[];
    cagePhase=``;
    catchPass=!1;
    encounterWait=0;
    encounterWild=null;
    talkNpc=``;
    guidePage=``;
    phoneTab=`玩家好友`;
    phoneChat=``;
    phoneDraft=``;
    phoneFee=!1;
    phoneCall=null;
    talkHealed=!1;
    nurseryVisit=!1;
    courierPick=``;
    courierAskRelease=!1;
    chatLog=[];
    chatTab=`all`;
    chatSpeak=`zone`;
    chatOpen=!1;
    chatWelcomed=!1;
    chatBox=ou(1280, 720);
    chatDrag=null;
    chatMoved=!1;
    heroLook=Rc(kc);
    heroNick=b1;
    heroDir=`down`;
    heroWalk=!1;
    keyNote=``;
    talkNod=0;
    gateLock=!1;
    hpReady=!1;
    pendingWild=null;
    beats=[];
    beatHold=0;
    presenting=!1;
    rng=Date.now() & 268435455 || 1;
    battle=null;
    battleMenu=`main`;
    evoUrl=``;
    trainerId=``;
    needPlayerSwitch=!1;
    needAiSwitch=!1;
    quizAt=0;
    answers=[];
    repick=!1;
    summaryUid=``;
    shopId=``;
    shopQty={};
    bagPick=``;
    bagSel=``;
    partySel=``;
    skillFocus=``;
    skillJump=``;
    remote=null;
    net=null;
    logSeen=0;
    expTaken=!1;
    onlineBans=[];
    token=``;
    serverSave=null;
    zoneNet=null;
    fightOn=null;
    peers=new Map;
    netX=0;
    netY=0;
    drawX=0;
    drawY=0;
    channel=0;
    hidden=0;
    chat=[];
    selfId=``;
    challenge=null;
    queueText=``;
    nearNames=[];
    lastInputAt=0;
    inputSeq=0;
    lastPing=0;
    zoneGen=0;
    movingZone=!1;
    roomCode=``;
    clips={
        0: null,
        1: null
    };
    queues={
        0: [],
        1: []
    };
    fx=_g();
    binds=Zh(localStorage);
    device=`keyboard`;
    moveInput=new Xc;
    turnGate=ma();
    prevPad=null;
    cursor=0;
    rebind=null;
    cueSeen=0;
    ctx;
    constructor(e, t) {
        this.ui = e, this.db = se(), this.slot = t, document.title = this.db.meta.title+' · V52.0.9 網頁版';
        let n = e.canvas.getContext(`2d`);
        if (!n) throw Error(`canvas`);
        this.ctx = n;
        let r = e => {
            let t = e.target.closest(`button`);
            if (!t) return;
            let n = t.dataset.act;
            n && this.onAct(n, t.dataset.arg ?? ``);
        };
        document.querySelector(`#speeddock`)?.addEventListener(`click`, r), e.panel.addEventListener(`click`, e => {
            e.target.closest(`button`) ? r(e) : this.lines.length && e.target.closest(`.talkbox, .talkstage, #log`) && this.advance();
        }), e.panel.addEventListener(`dblclick`, e => {
            let t = e.target.closest(`button`), n = t?.dataset.act === `party-select` ? t.dataset.arg : ``;
            n && this.onAct(`lead`, n);
        }), e.panel.addEventListener(`input`, e => {
            let t = e.target;
            t instanceof HTMLInputElement && t.id === `dex-q` ? (this.dexQuery = t.value, this.renderDexKeep()) : t instanceof HTMLInputElement && t.id === `bag-q` ? (this.bagQuery = t.value, 
            this.renderBagKeep()) : t instanceof HTMLInputElement && (t.id === `name` || t.id === `hero-name`) ? this.heroNick = t.value : t instanceof HTMLInputElement && t.id === `phone-text` ? this.phoneDraft = t.value : t instanceof HTMLInputElement && t.type === `range` && this.syncVolumeSlider(t);
        }), e.panel.addEventListener(`change`, e => {
            let t = e.target;
            t instanceof HTMLInputElement && t.type === `range` ? this.syncVolumeSlider(t) : t instanceof HTMLSelectElement && t.id === `dex-type` && (this.dexType = t.value, 
            this.render());
        }), e.hotbar.addEventListener(`click`, r), e.party.addEventListener(`click`, r), 
        e.prompt.addEventListener(`click`, r), e.panel.addEventListener(`pointerover`, e => {
            let t = e.target.closest(`button`);
            if (!t) return;
            let n = this.buttons().indexOf(t);
            n < 0 || (this.cursor = n, this.device = `keyboard`, this.markCursor(), this.ui.prompt.textContent = this.promptText());
        }), e.log.addEventListener(`click`, e => {
            let t = e.target.closest(`button`);
            t?.dataset.act ? this.onAct(t.dataset.act, t.dataset.arg ?? ``) : this.advance();
        });
        let i = document.querySelector(`#dpad`);
        i?.addEventListener(`pointerdown`, e => {
            let t = e.target.closest(`button`), n = t?.dataset.dir;
            n && (e.preventDefault(), t instanceof HTMLElement && t.setPointerCapture(e.pointerId), 
            this.moveInput.press(n, `touch`), this.device = `keyboard`);
        });
        let a = () => this.moveInput.releaseTouch();
        i?.addEventListener(`pointerup`, a), i?.addEventListener(`pointerleave`, a), i?.addEventListener(`pointercancel`, a), 
        i?.addEventListener(`lostpointercapture`, a), i?.addEventListener(`touchend`, a), 
        i?.addEventListener(`touchcancel`, a), i?.querySelectorAll(`button`).forEach(e => {
            e.addEventListener(`pointerleave`, a), e.addEventListener(`pointercancel`, a);
        }), window.addEventListener(`pointerup`, a), window.addEventListener(`touchend`, a), 
        window.addEventListener(`touchcancel`, a), window.addEventListener(`pointercancel`, a), 
        document.querySelector(`#act`)?.addEventListener(`pointerdown`, e => {
            e.preventDefault(), e.stopPropagation(), P(), this.mode === `world` && this.interact();
        }), window.addEventListener(`pointerdown`, () => P()), window.addEventListener(`touchstart`, () => P(), {
            passive: !0
        }), window.addEventListener(`touchend`, () => P()), window.addEventListener(`keydown`, () => P()), 
        window.addEventListener(`keydown`, e => this.onKey(e, !0)), window.addEventListener(`keyup`, e => this.onKey(e, !1)), 
        window.addEventListener(`blur`, () => {
            this.clearAllMovementInput();
        }), this.tapMode = Aa(), this.trackSeen = qa(), this.trackFold = Ya(this.trackSeen, Ga()), 
        document.querySelector(`#runbtn`)?.addEventListener(`click`, () => {
            this.runLock = !this.runLock, this.paintRunBtn();
        }), document.querySelector(`#ridebtn`)?.addEventListener(`click`, () => {
            this.mode === `world` && this.toggleRide();
        }), document.querySelector(`#skillbtn`)?.addEventListener(`click`, () => {
            this.mode === `world` && (this.skillAsk = !0, this.render());
        }), window.addEventListener(`resize`, () => {
            this.fitChatDock(), this.render();
        }), window.addEventListener(`beforeunload`, () => this.persist());
        let o = () => this.enterBackground(), s = () => this.leaveBackground();
        document.addEventListener(`visibilitychange`, () => {
            document.hidden ? o() : s();
        }), window.addEventListener(`blur`, o), window.addEventListener(`focus`, s), window.addEventListener(`pagehide`, o), 
        e.canvas.addEventListener(`pointerdown`, e => this.onCanvas(e));
    }
    start() {
        this.v44Browsing = true; rememberSlot(this.slot); let e = readBeforeBoot(this.slot, L_);
        this.bootSeq52 = e.baseline ?? 0;
        this.save = e.data, e.corrupt && e.source === `backup` ? this.saveFault = `主存檔損壞，已還原備份。回復點序號 ` + (e.restoredFrom ?? 0) : e.corrupt && (this.saveFault = `存檔損壞，無法讀取。請重新開始或稍後再試`), 
        this.save && (Pr(this.save, this.db), As(this.save, this.db), this.save.riding = !1, 
        this.syncFollower(), this.persist()), this.chatOpen = du(), this.save?.playerName === `試玩` && (this.save.playerName = b1, 
        this.persist()), this.save && (this.dir = this.save.dir ?? `down`, this.turnGate = ma(this.dir), 
        this.sceneTask = this.enter(this.save.map, this.save.x, this.save.y)), this.ui.stage.querySelector(`#loadretry`)?.addEventListener(`click`, () => {
            if (this.mode === `opening`) {
                this.beginOpening();
                return;
            }
            let e = this.pendingScene;
            e && (this.worldWanted = !0, this.sceneTask = this.enter(e.map, e.x, e.y).then(e => (e && this.mode !== `networld` && this.startSolo47(this.freshPending47===true), e)));
        }), this.mode = `title`, this.render(), document.fonts?.load(`700 24px Cubic11`);
        let t = e => {
            let n = this.lastTs ? e - this.lastTs : 1e3 / 60;
            this.lastTs = e, this.tick(_a(n, this.resumed)), this.resumed = !1, requestAnimationFrame(t);
        };
        requestAnimationFrame(t);
    }
    tick(e) {
        if(this.exploring45)return;
        if(this.soloAfterDelivery47&&!this.save?.pendingOverflow&&this.mode==='world'&&!this.lines.length){
            this.soloAfterDelivery47=false;this.startSolo47(false);return;
        }
        if(this.overlay47){
            if(this.mode==='title'){this.overlay47.end();return}
            if(this.mode==='world'&&!this.battle&&!this.lines.length&&!this.busy&&!this.guideOffer&&
              !this.challengeAsk&&!this.mineAsk&&!this.catchResult&&!this.skillAsk&&!this.mateAsk&&
              !this.scoutRows&&!this.settleCard&&!this.evoUrl&&!this.rideMotion&&!this.skillMotion&&!this.defeatShow){
                this.overlay47.resume();return;
            }
        }
        if (this.syncBattleCanvas(), this.paused) this.draw(); else {
            if (this.frame++, this.timeMs += e, this.save && this.mode !== `online-plan` && this.mode !== `title` && this.mode !== `single` && this.mode !== `name` && this.mode !== `quiz` && this.mode !== `pick` && this.mode !== `opening` && (this.save.playMs = (this.save.playMs ?? 0) + e),
            this.pollPads(), this.pumpClips(), this.fx = yg(this.fx, e / 1e3), this.stepWalk(e), 
            this.stepFollow(e), this.stepCage(), this.stepRhythm(), this.battleBannerMs > 0 && (this.battleBannerMs = Math.max(0, this.battleBannerMs - e)), 
            this.stepFace(e), this.stepDust(e), this.stepHp(e), this.stepBeats(e), this.stepShow(e), 
            this.battleFade > 0 && (this.battleFade = Math.max(0, this.battleFade - e / m1)), 
            this.grassBurst > 0 && (this.grassBurst = Math.max(0, this.grassBurst - e / 350)), 
            this.mapFade > 0 && (this.mapFade = Math.max(0, this.mapFade - e / 420)), this.bannerMs > 0 && (this.bannerMs = Math.max(0, this.bannerMs - e)), 
            this.bang > 0 && (this.bang = Math.max(0, this.bang - e / 700)), this.blocked > 0 && (this.blocked = Math.max(0, this.blocked - e / 220)), 
            this.followerHappy > 0 && (this.followerHappy = Math.max(0, this.followerHappy - e / 900)), 
            this.interactHop > 0 && (this.interactHop = Math.max(0, this.interactHop - e / 420)), 
            this.settleAge < 180 && (this.settleAge += e), this.turnAge < 140 && (this.turnAge += e), 
            this.stepRideMotion(), this.stepDefeat(), this.noticeMs > 0 && (this.noticeMs = Math.max(0, this.noticeMs - e)), 
            this.gainMs > 0 && (this.gainMs = Math.max(0, this.gainMs - e)), this.talkNod > 0 && (this.talkNod = Math.max(0, this.talkNod - e / 420)), 
            this.encounterWait > 0 && (this.encounterWait = Math.max(0, this.encounterWait - e), 
            this.encounterWait === 0 && this.encounterWild && this.mode === `world`)) {
                let e = this.encounterWild;
                this.encounterWild = null, this.bang = 0, this.startWild(e.speciesId, e.level);
            }
            if (this.lines[0] && this.chars < this.lines[0].length) {
                if ((this.mode === `battle` || this.mode === `online`) && this.pace === `skip`) this.chars = this.lines[0].length; else {
                    this.charClock += e;
                    let t = Math.max(12, Math.round(p1 * (oc(this.textSpeed) === 0 ? .45 : oc(this.textSpeed) / 420)));
                    for (;this.charClock >= t && this.chars < this.lines[0].length; ) this.chars++, 
                    this.charClock -= t, this.chars % 2 == 0 && $t();
                }
                this.paintLog(), this.fitDialogue();
            }
            if (this.mode === `world` && !this.lines.length && !this.busy && this.walkAge >= this.walkSpan && !this.pendingWild && !this.defeatShow && !this.catchResult && !this.rideMotion && !this.skillAsk && !this.skillMotion && !this.mateAsk && !this.scoutRows && (this.considerHeldMove(), 
            this.idleCompanion()), this.mode === `networld` && !this.lines.length && this.netWalk(), 
            this.zoneNet && (this.mode === `networld` || this.mode === `online`) && this.pingZone(), 
            this.glide(e), this.easeCamera(e), this.foldTrackIfDue(), this.skillMotion) {
                let e = this.timeMs - this.skillMotion.started, t = e < 140 ? `停步` : e < 280 ? `豎耳` : e < 420 ? `嗅聞` : e < 560 ? `探查` : `返回`;
                this.banner = t, this.bannerMs = 180;
            }
            this.finishSkillMotion(), this.cueRiver(), this.syncMusic(), this.stepPhoneCall(), 
            this.draw();
        }
    }
    draw() {
        if (this.paintHeroPreview(), this.paintItemGain(), this.syncBattleCanvas(), this.ctx.imageSmoothingEnabled = this.quality !== `標準`, 
        this.loadGate !== `off` && !this.region || (this.mode === `world` || this.mode === `networld`) && !this.sceneReady && !this.region) {
            this.ctx.fillStyle = `#f3e2c0`, this.ctx.fillRect(0, 0, this.ui.canvas.width, this.ui.canvas.height);
            return;
        }
        if(this.overlay47&&!['battle','switch','online','networld'].includes(this.mode)){
            // The live field stays mounted behind the ledger.
            return;
        }
        let e = this.db.stats[0]?.name ?? ``;
        if ((this.mode === `battle` || this.mode === `switch`) && this.battle) {
            this.settleBattleSlot();
            let t = this.battle.sides[0].party[this.battle.sides[0].active], n = this.battle.sides[1].party[this.battle.sides[1].active];
            Bh(this.ctx, {
                hpLabel: e,
                back: (this.overlay47?.arena52??this.region)?.kind === `underwater` ? `#16445c` : this.battleScene() === `cave` ? `#1a2428` : `#7d9a52`,
                backdrop: this.battleBackdrop(),
                scene: this.battleScene(),
                theme: ud(this.overlay47?.arena52??this.region),
                time: this.frame,
                timeMs: this.timeMs,
                fx: this.shakeOn ? this.fx : {
                    ...this.fx,
                    shake: 0
                },
                fxKind: this.fxKind,
                fxMode: this.fxMode,
                moveFx: this.moveFxFrame(),
                fade: this.battleFade,
                floats: this.floatFrames(),
                lunge: this.lungeFrame(),
                hitFlash: this.hitFrame(),
                you: {
                    ...this.actor(0, t.mon.speciesId, B(t.mon, this.db), t.mon.level, this.shownHp[0], t.stats.hp, t.mon.hp <= 0 && this.shownHp[0] <= 0, t.mon.exp),
                    status: t.status,
                    shownExp: this.shownExp,
                    focus: this.battleFocus() === 0,
                    dim: this.battleFocus() === 1
                },
                foe: {
                    ...this.actor(1, n.mon.speciesId, B(n.mon, this.db), n.mon.level, this.shownHp[1], n.stats.hp, n.mon.hp <= 0 && this.shownHp[1] <= 0 && this.battle.outcome !== `caught`),
                    wild: this.battle.kind === `wild`,
                    status: n.status,
                    focus: this.battleFocus() === 1,
                    dim: this.battleFocus() === 0
                },
                banner: this.battleBannerMs > 0 ? this.battleBanner : void 0,
                cage: this.cageFrame(),
                rhythm: this.rhythmFrame(),
                levelUp: this.curtain?.kind === `level` ? {
                    name: this.curtain.name,
                    lines: this.curtain.lines
                } : void 0,
                evolve: this.curtain?.kind === `evolve` ? {
                    name: this.curtain.name,
                    fromUrl: this.curtain.fromUrl,
                    toUrl: this.curtain.toUrl,
                    t: this.evolveT()
                } : void 0,
                appearance: Lc(this.save?.playerAppearance),
                quality: this.quality
            });
        } else if (this.remote && (this.remote.phase === `choose` || this.remote.phase === `switch` || this.remote.phase === `end`) && this.remote.you && this.remote.foe) {
            let t = this.remote.you.members[this.remote.you.active], n = this.remote.foe.members[this.remote.foe.active];
            Bh(this.ctx, {
                hpLabel: e,
                back: `#8ec6d8`,
                backdrop: this.battleBackdrop(),
                scene: this.battleScene(),
                theme: ud(this.overlay47?.arena52??this.region),
                time: this.frame,
                timeMs: this.timeMs,
                fx: this.shakeOn ? this.fx : {
                    ...this.fx,
                    shake: 0
                },
                fxKind: this.fxKind,
                fxMode: this.fxMode,
                moveFx: this.moveFxFrame(),
                fade: this.battleFade,
                floats: this.floatFrames(),
                lunge: this.lungeFrame(),
                hitFlash: this.hitFrame(),
                you: t ? this.actor(0, t.speciesId, t.name, t.level, this.hpReady ? this.shownHp[0] : t.hp, t.max, t.hp <= 0 && (!this.hpReady || this.shownHp[0] <= 0)) : void 0,
                foe: n ? this.actor(1, n.speciesId, n.name, n.level, this.hpReady ? this.shownHp[1] : n.hp, n.max, n.hp <= 0 && (!this.hpReady || this.shownHp[1] <= 0)) : void 0,
                appearance: Lc(this.save?.playerAppearance ?? this.serverSave?.playerAppearance),
                quality: this.quality
            });
        } else if (this.mode === `networld` && this.region) {
            let e = this.serverSave?.party.find(e => !e.isEgg);
            gh(this.ctx, {
                region: this.region,
                x: this.drawX,
                y: this.drawY,
                dir: this.dir,
                frame: this.frame,
                timeMs: this.timeMs,
                walking: Math.hypot(this.netX - this.drawX, this.netY - this.drawY) > .02,
                walkPhase: this.timeMs % pa(!1, this.wantsRun()) / pa(!1, this.wantsRun()),
                stepParity: Math.floor(this.timeMs / pa(!1, this.wantsRun())) % 2,
                running: this.wantsRun(),
                face: this.face,
                followX: this.followX,
                followY: this.followY,
                followDir: this.follow.dir,
                camX: this.camX,
                camY: this.camY,
                dust: this.dust,
                playerName: S1(this.serverSave?.playerNickname || this.serverSave?.playerName),
                appearance: Lc(this.serverSave?.playerAppearance),
                followerId:e?.speciesId, riding: !1,
                follower: e ? this.db.speciesById.get(e.speciesId)?.sprite : void 0,
                followerPose: this.idlePose(),
                followerUrl: e ? this.artUrl(e.speciesId) : void 0,
                others: [ ...this.peers.values() ].map(e => ({
                    name: e.name,
                    x: e.drawX,
                    y: e.drawY,
                    dir: e.dir
                })),
                fxMode: this.fxMode,
                interactKey: Y(`interact`, this.binds),
                quality: this.quality
            });
        } else if (this.region && this.save && this.mode !== `online-plan` && this.mode !== `title` && this.mode !== `single` && this.mode !== `name` && this.mode !== `quiz` && this.mode !== `opening` && this.mode !== `pick` && this.mode !== `online-plan`) {
            let e = this.followMon();
            gh(this.ctx, {
                region: this.region,
                x: this.viewX,
                y: this.viewY,
                dir: this.dir,
                frame: this.frame,
                timeMs: this.timeMs,
                walking: this.walkAge < this.walkSpan,
                walkPhase: this.walkSpan > 0 ? Math.min(1, this.walkAge / this.walkSpan) : 1,
                face: this.face,
                followX: this.followX,
                followY: this.followY,
                followDir: this.follow.dir,
                followWalking: !(e && e.hp <= 0) && this.walkAge < this.walkSpan && (this.follow.fromX !== this.follow.x || this.follow.fromY !== this.follow.y),
                walkStride: this.walkStride,
                stepParity: this.stepFoot,
                running: this.wantsRun() || this.wantsSprint(),
                idleMs: this.walkAge < this.walkSpan ? 0 : Math.max(0, this.timeMs - this.stoppedAt),
                settle: this.settleAge,
                turnBlend: ff(this.turnAge),
                fallen: this.defeatShow ? Math.min(1, (this.timeMs - this.defeatShow.started) / 480) : 0,
                interactHop: this.interactHop > 0 ? Math.sin(this.interactHop * Math.PI) * 8 : 0,
                camX: this.camX,
                camY: this.camY,
                grassBurst: this.grassBurst,
                dust: this.dust,
                playerName: S1(this.save.playerNickname || this.save.playerName),
                appearance: Lc(this.save.playerAppearance),
                riding: !!((this.save.riding || this.rideMotion) && e && e.hp > 0 && ra(this.db.speciesById.get(e.speciesId))),
                rideLift: this.rideLift(),
                sprinting: this.wantsSprint() && (this.runHeld || this.runLock),
                follower: e ? this.db.speciesById.get(e.speciesId)?.sprite : void 0,
                followerPose: this.idlePose(),
                followerUrl: e ? this.artUrl(e.speciesId) : void 0,
                followerId: e?.speciesId,
                followerTypes: e ? this.db.speciesById.get(e.speciesId)?.types : void 0,
                followerBody: e ? this.db.speciesById.get(e.speciesId)?.bodyArchetype : void 0,
                followerTrait: e ? this.db.speciesById.get(e.speciesId)?.traitProfile : void 0,
                followerHappy: e && e.hp <= 0 ? 0 : this.followerHappy,
                blocked: this.blocked,
                bang: this.bang,
                fade: Math.max(this.mapFade, this.defeatShow ? Math.min(1, Math.max(0, (this.timeMs - this.defeatShow.started - 480) / 420)) : 0),
                banner: this.bannerMs > 0 ? this.banner : ``,
                nearNpc: !0,
                talkNpc: this.talkNpc,
                npcMinute: N44.current(this.save),
                guideSouth: Ji(this.save.map, this.save.x, this.save.y, this.region.rows.length),
                tiles: this.db.tiles,
                exitHint: this.exitHintText(),
                dangerHint: qi(this.region, this.save.x, this.save.y),
                navPin: this.navPinText(),
                tiredFollow: !!e && e.hp <= 0,
                talkNod: this.talkNod,
                touchUi: this.touchUi(),
                interactKey: Y(`interact`, this.binds),
                quality: this.quality,
                fxMode: this.fxMode
            });
        } else wh(this.ctx, yl.valley, `#163246`), this.ctx.fillStyle = `rgba(28, 40, 34, 0.28)`, 
        this.ctx.fillRect(0, 0, this.ui.canvas.width, this.ui.canvas.height), this.ctx.fillStyle = `#f6edd8`, 
        this.ctx.font = `700 22px ` + x1, this.ctx.fillText(`伴途`, 72, 168), this.ctx.strokeStyle = `#d4b06a`, 
        this.ctx.strokeRect(64, 146, 72, 32), this.paintTitleGlyph(this.db.meta.title, 72, 220, 56), 
        this.paintTitleGlyph(this.db.meta.subtitle, 72, 268, 24), this.ctx.fillStyle = `#f6edd8`, 
        this.ctx.font = `600 18px ` + x1, this.ctx.fillText(this.keyHelp(), 72, 312);
    }
    paintTitleGlyph(e, t, n, r) {
        let i = document.createElement(`canvas`);
        this.ctx.font = `700 ${r}px ${x1}`, i.width = Math.ceil(this.ctx.measureText(e).width * 2) + 24, 
        i.height = r * 2 + 16;
        let a = i.getContext(`2d`);
        a && (a.font = `700 ${r * 2}px ${x1}`, a.fillStyle = `#f6edd8`, a.textBaseline = `alphabetic`, 
        a.fillText(e, 8, r * 2), this.ctx.imageSmoothingEnabled = !0, this.ctx.drawImage(i, t, n - r, i.width / 2, i.height / 2));
    }
    battleScene() {
        return ld(this.overlay47?.arena52??this.region);
    }
    battleBackdrop() {
        return dd(this.overlay47?.arena52??this.region);
    }
    showItemGain(e, t) {
        this.gainItem = e, this.gainText = t, this.gainMs = 2400, this.interactHop = 1, 
        this.banner = `撿取`, this.bannerMs = 700, this.paintItemGain();
    }
    paintItemGain() {
        let e = document.querySelector(`#itemgain`);
        e instanceof HTMLElement && (this.gainMs <= 0 || !this.gainItem ? (e.hidden = !0, 
        e.innerHTML = ``) : (e.hidden = !1, e.innerHTML = ps(this.gainItem) + `<span>` + Q(this.gainText) + `</span>`));
    }
    paintLog() {
        if(this.mode==="world" && this.lines.length && this.talkNpc){const p=this.ui.panel.querySelector(".npc44-line"); if(p)p.textContent=this.lines[0].slice(0,this.chars);}
        if (this.mode === `opening`) this.ui.log.textContent = ``, this.lines[0] && (this.chars = this.lines[0].length); else if (this.lines[0]) this.ui.log.innerHTML = `<div class="talktools"><button data-act="talk-review">回看對話</button></div><p class="talkbody">◆ ${Q(this.lines[0].slice(0, this.chars))}</p>`; else if ((this.mode === `battle` || this.mode === `switch`) && this.battle && this.battleMenu === `main`) {
            if (this.presenting) {
                this.ui.log.textContent = ``;
                return;
            }
            let e = B(this.battle.sides[0].party[this.battle.sides[0].active].mon, this.db) + `要怎麼做？`;
            if (this.pace === `skip` && this.battleLog.length) {
                this.ui.log.textContent = `◆ ` + e + `　回合摘要：` + this.battleLog.slice(-5).join(`；`);
                return;
            }
            this.ui.log.textContent = `◆ ` + e;
        } else this.ui.log.textContent = ``;
    }
    fitDialogue() {
        let e = this.ui.log;
        if (e && !e.hidden && e.textContent) {
            e.style.height = `auto`, e.style.maxHeight = `none`;
            let t = Math.ceil(e.scrollHeight + 6);
            e.style.minHeight = Math.max(76, t) + `px`, e.style.height = Math.max(76, t) + `px`;
        }
        let t = this.ui.panel.querySelector(`.talkbox`), n = this.ui.panel.querySelector(`.talkbody`);
        if (t instanceof HTMLElement && n instanceof HTMLElement) {
            t.style.height = `auto`, t.style.maxHeight = `none`;
            let e = Math.ceil(n.scrollHeight + 36);
            t.style.minHeight = Math.max(210, e) + `px`;
        }
    }
    rememberDexScroll() {
        let e = this.ui.panel.querySelector(`.dexgrid`);
        e instanceof HTMLElement && (this.dexScroll = e.scrollTop);
        let t = this.ui.panel.querySelector(`.bookbody`);
        t instanceof HTMLElement && this.mode === `dex` && (this.dexBodyScroll = t.scrollTop);
    }
    restoreDexScroll() {
        if (this.mode !== `dex`) return;
        let e = () => {
            let e = this.ui.panel.querySelector(`.dexgrid`);
            e instanceof HTMLElement && (e.scrollTop = this.dexScroll);
            let t = this.ui.panel.querySelector(`.bookbody`);
            t instanceof HTMLElement && (t.scrollTop = this.dexBodyScroll);
        };
        e(), requestAnimationFrame(e);
    }
    render() {
        this.rememberDexScroll();
        let e = this.db.meta, t = this.db.world.progression;
        if (this.ui.title.textContent = e.title, this.save && this.region) {
            let n = Fs(this.save, this.db), r = this.db.placeById.get(this.region.id), i = r ? r.continentName + `／` + r.nationName : ``;
            this.ui.place.textContent = `${this.region.name}  ${i}  ${e.currency}${this.save.shells}  ${t.counterLabel}${n}/${t.required}`;
        } else this.ui.place.textContent = e.subtitle;
        this.saveFault && (this.ui.place.textContent = this.saveFault), this.remote?.code && this.mode === `online` && (this.ui.place.textContent = `房間 ` + this.remote.code), 
        this.mode === `networld` && this.region && (this.ui.place.textContent = `${this.region.name}　頻道 ${this.channel + 1}`), 
        this.paintLog(), this.fitDialogue(), this.paintItemGain(), this.ui.stage.dataset.mode = this.mode, 
        this.ui.stage.dataset.dialog = Ud(this.mode, this.lines.length > 0) || this.challengeAsk || this.mineAsk || this.catchResult || this.skillAsk || this.mateAsk || this.scoutRows || this.mode === `ending` ? `open` : ``, 
        this.ui.panel.dataset.menu = this.mode === `battle` || this.mode === `online` || this.mode === `switch` ? this.battleMenu : ``, 
        this.ui.panel.innerHTML = this.wrapHandbook(this.panel());
        const local51=this.ui.panel.querySelector('[data-local51]');
        if(local51)this.overlay47?.nearby?.(local51);
        this.ui.panel.querySelector(".ledger49 nav [aria-current]")?.scrollIntoView?.({block:"nearest",inline:"nearest"});
        N44.bind(this);
        let n = this.ui.panel.querySelector(`#chat`);
        n instanceof HTMLInputElement && (n.placeholder = `輸入訊息，按` + Y(`confirm`, this.binds) + `送出`), 
        this.paintChat(), this.paintHud(), bantuCombat44.prepareControls(this.ui,this.mode,this.remote), this.paintHeroPreview(), this.cursor = 0, this.markCursor(), 
        this.restoreDexScroll();
    }
    handbookMode() {
        return this.mode === `menu` || this.mode === `party` || this.mode === `box` || this.mode === `summary` || this.mode === `bag` || this.mode === `dex` || this.mode === `quests` || this.mode === `skills` || this.mode === `map` || this.mode === `ride` || this.mode === `settings` || this.mode === `hero` || this.mode === `phone` || this.mode === `save`;
    }
    handbook(e) {
        return journal49(this,e);
    }
    panel() {
        if (this.settleCard) return this.settleCardPanel();
        if (this.catchResult) return this.catchResultPanel();
        if (this.skillAsk) return this.skillAskPanel();
        if (this.mateAsk) return this.matePanel();
        if (this.scoutRows) return this.scoutPanel();
        if (this.talkReview) return this.talkReviewPanel();
        if (this.mode === `world` && this.challengeAsk && !this.lines.length) return this.challengePanel();
        if (this.mode === `world` && this.mineAsk && !this.lines.length) return this.minePanel();
        if (this.lines.length && this.mode !== `quiz` && this.mode !== `name`) {
            let e = this.mode === `opening` ? `<button data-act="skip-open">跳過</button>` : ``;
            return (this.evoUrl ? `<img class="summaryart" ${C45.attr(this.evoUrl)} alt="">` : ``) + `<button data-act="next">繼續</button>` + e;
        }
        if (this.mode === `title`) return `<div class="brand45"><i aria-hidden="true">伴</i><h1>伴途</h1><b>B A N T U <span class="mark46">V52.0.9 網頁版</span></b><small>與萌伴踏上旅程，從晨露鎮出發。</small></div><button class="primary" data-act="single">單人遊玩</button><button data-act="trial006">試騎木靈柴老大</button><button data-act="field-v45">世界探索</button><button data-act="duo46">連線遊玩</button>`;
        if (this.mode === `single`) return [ '<div class="solo46"><small>伴途　·　V52.0.9 網頁版</small><h2>單人遊玩</h2><p>'+(this.save?'調整角色後，原本的隊伍與旅程進度會保留。':'進度會存在這個瀏覽器。建立角色後，往東到田埂路尋找萌伴。')+'</p></div>', this.newAsk?'':`<button data-act="switch524" aria-pressed="${isF3()}" class="switch524"><span>${isF3()?'F3 星月引路人':'自訂旅人'}</span><small>${isF3()?'切回自訂外觀':'使用 F3 造型'}</small></button>`, this.save ? `<button class="primary" data-act="continue">繼續旅程</button><button data-act="edit-existing51">調整現有角色</button><button data-act="v44-current">下載存檔</button>` : ``,  this.newAsk ? `<div class="card"><p>開始新旅程會覆蓋目前進度。確定要覆蓋嗎？</p></div><button class="primary" data-act="new-ok">確定覆蓋</button><button data-act="new-no">取消</button>` : `<button class="primary" data-act="new">${this.save?"新的旅程":"建立角色"}</button>`, `<button data-act="title">返回</button>` ].join(``);
        if (this.mode === `online-plan`) return this.onlinePlanPanel();
        if (this.mode === `settings`) return this.settingsPanel();
        if (this.mode === `save`) return this.savePanel();
        if (this.mode === `name`) return this.heroEditor(!0);
        if (this.mode === `hero`) return this.heroEditor(!1);
        if (this.mode === `quiz`) {
            let e = this.db.quiz.questions[this.quizAt];
            return `<div class="card"><h3>${Q(this.db.quiz.intro)}</h3><p>${Q(e.text)}</p></div>` + e.options.map((e, t) => `<button data-act="quiz" data-arg="${t}">${Q(e.text)}</button>`).join(``);
        }
        return this.mode === `opening` ? `<button data-act="skip-open">跳過</button>` : this.mode === `pick` ? this.pickPanel() : this.mode === `menu` ? this.menuPanel() : this.mode === `switch` ? this.switchButtons() : this.mode === `party` || this.mode === `box` ? this.partyPanel() : this.mode === `summary` ? this.summaryPanel() : this.mode === `phone` ? this.phonePanel() : this.mode === `courier` ? this.courierBody() : this.mode === `bag` ? this.bagPanel() : this.mode === `shop` ? this.shopPanel() : this.mode === `forge` ? this.forgePanel() : this.mode === `daycare` ? this.daycarePanel() : this.mode === `dex` ? this.dexPanel() : this.mode === `quests` ? this.questPanel() : this.mode === `skills` ? this.skillPanel() : this.mode === `map` ? this.mapPanel() : this.mode === `ride` ? this.ridePanel() : this.mode === `learn` ? this.learnPanel() : this.mode === `guide` ? this.guidePanel() : this.mode === `talk` ? this.talkPanel() : this.mode === `ending` ? this.endingPanel() : this.mode === `battle` ? this.presenting ? `` : this.battlePanel() : this.mode === `online` ? this.onlinePanel() : this.mode === `networld` ? this.netPanel() : ``;
    }
    wrapHandbook(e) {
        if(this.mode==="hero"||this.mode==="name")return e;
        if(this.mode==="talk" && this.closedV44) return N44.closedShell(this.talkNpc,this.save); if(this.mode==="world" && this.lines.length && this.talkNpc && N44.cast[this.talkNpc] && !this.talkReview && !this.settleCard && !this.catchResult && !this.skillAsk && !this.mateAsk && !this.scoutRows && !this.evoUrl) return N44.speech(this.talkNpc,this.lines[0],e);
        return this.mode === `opening` && this.lines[0] ? this.openingShell(e) : this.lines.length ? e : this.handbookMode() ? this.handbook(e) : this.mode === `shop` ? this.tradeShell(`雜貨商`, e) : this.mode === `forge` ? this.tradeShell(`鑄造`, e) : this.mode === `daycare` ? this.tradeShell(`育幼師`, e) : this.mode === `courier` ? this.handbook(`<h3>手機聯絡育幼師</h3>${e}<div class="courieracts">${this.courierActions()}</div>`) : this.mode === `guide` ? this.portraitShell(`mishu`, e) : this.mode === `talk` && fl(this.talkNpc) ? this.portraitShell(this.talkNpc, e) : e;
    }
    portraitShell(e, t) {
        return N44.shell(e,Q(ml(e)),t,{line:t.split("<button")[0],original:Q(pl(e))});
    }
    openingShell(e) {
        const line = this.lines[0] ?? "", {cast, narrator} = this.db.opening;
        const n = Jl(line, cast, narrator);
        // Opening narration names the arriving companion before its first line.
        // Derive both fields from this line even on replay or a skipped line.
        const subject = n.name === narrator.name ? cast.find(actor => line.startsWith(actor.name)) : null;
        const r = subject?.portrait ?? n.portrait, i = n.name;
        let v44 = N44.openingId(r); if(v44) return N44.shell(v44,Q(i),"<p>"+Q(n.text)+"</p><div class=talkactions>"+e+"</div>",{line:n.text,original:Q(r)});
        return `<div class="talkstage"><img class="talkportrait" ${C45.attr(r)} alt="${Q(subject?.name ?? i)}"><div class="talkbox"><div class="talkname">${Q(i)}</div><div class="talkbody"><p>${Q(n.text)}</p><div class="talkactions">${e}</div></div></div></div>`;
    }
    tradeShell(e, t) {
        return `<div class="handbook"><div class="bookhead"><strong>${Q(e)}</strong><button data-act="close">關閉</button></div><div class="bookbody">${t}</div></div>`;
    }
    pickPanel() {
        let e = this.db.quiz.candidates.map(e => {
            let t = this.db.speciesById.get(e.speciesId), n = this.artUrl(e.speciesId), r = n ? `<img class="pickart" ${C45.attr(n)} alt="">` : ``;
            return `<button data-act="pick" data-arg="${e.speciesId}">${r}<b>${Q(t?.name ?? ``)}</b><br>${Q(e.blurb)}</button>`;
        });
        return `<div class="card"><p>${Q(this.db.quiz.intro)}</p></div>` + e.join(``);
    }
    menuPanel() {
        let e = this.db.world.progression, t = this.save && Fs(this.save, this.db) < e.required ? `<p>${Q($i)}。${Q(la)}</p>` : ``;
        return `<div class="card"><h3>說明</h3><p>${Q(this.keyHelp())}</p><p>手帖可查看圖鑑、隊伍、背包、委託、地圖、騎乘與設定。</p>${Yu.map(e => `<p>${Q(e)}</p>`).join(``)}<p>${Q(lr)}</p><p>${Q(e.counterLabel)} ${this.save ? Fs(this.save, this.db) : 0}/${e.required}</p>${t}</div>` + [ [ `skills`, `技能` ], [ `save`, `存檔` ], [ `guide-replay`, `重看新手教學` ], [ `type-review`, `回看屬性說明` ] ].map(([e, t]) => `<button data-act="${e}">${t}</button>`).join(``);
    }
    ride006Available() {
        const s=this.save, pet=s?.party?.[s.follower??0];
        return !!(pet && Number(pet.speciesId)===6 && !pet.isEgg && pet.hp>0 &&
            !this.battle && !this.zoneNet && !this.rideMotion && !this.v44Browsing &&
            da(pet.speciesId===6?pet:{...pet,speciesId:6},this.db,s.flags,true).ok);
    }
    ridePanel() {
        const lead=this.save?.party?.[this.save.follower??0], field=this.overlay47;
        if(field && Number(lead?.speciesId)===6 && !lead.isEgg){
            const riding=!!this.save.riding, land=field.land006?.()??!['sea','underwater'].includes(field.arena52?.kind);
            const why=!land?'木靈柴老大是陸地坐騎，請先回到陸地。':
                lead.hp<=0?'木靈柴老大需要先恢復體力。':!this.ride006Available()?'請先結束目前的動作。':'';
            const hint=riding?'點右下角切換衝刺或慢行。下坐騎後就能在野外遇到萌伴。':
                '騎乘後可加快移動速度。要在野外遇到萌伴，請先下坐騎。';
            return '<div class="card"><h3>006　木靈柴老大　Lv.'+Q(String(lead.level))+'</h3><p>'+
                (why||hint)+'</p><p>在陸地地圖點「'+(riding?'下坐騎':'騎乘')+'」。</p></div>'+
                (why?'':'<button class="primary" data-act="ride">'+(riding?'下坐騎':'騎乘木靈柴老大')+'</button>');
        }
        let e = la, t = !!this.save?.riding, n = this.followMon(), r = n ? this.db.speciesById.get(n.speciesId) : void 0, i = !!r && na(r) === `小型`, a = !!this.save && Fs(this.save, this.db) < this.db.world.progression.required, o = this.save ? ca({
            tokens: Fs(this.save, this.db),
            trained: this.save.flags.includes(`ride_trained`),
            playtest: a,
            canCarry: ra(r),
            small: i
        }).map(e => `<p>${Q(e)}</p>`).join(``) : ``, s = a && !i ? `<p>試玩體驗特例。${Q(e)}</p>` : ``;
        if (!ra(r)) {
            let e = mf.map(e => `<button data-act="partner-skill" data-arg="${e}">${e}</button>`).join(``);
            return `<div class="card"><h3>騎乘與夥伴</h3><p>${i ? ea : `這位夥伴目前不能載人`}</p><p>這位夥伴可幫忙尋寶、採集，或偵查附近萌伴。</p>${this.carryMountIndex() >= 0 ? `<p>按下騎乘會改由隊伍裡可載人的中大型夥伴載你。</p>` : `<p>${ta}</p>`}${o}</div>${e}`;
        }
        return `<div class="card"><h3>騎乘</h3><p>${t ? `目前正在騎乘。` : `目前是步行。`}</p><p>騎乘可加快移動，也能通過部分需要坐騎的地形。騎乘中跑步會改為衝刺。</p>${s}${o}</div><button class="primary" data-act="ride">${t ? `下來` : `騎乘`}</button>`;
    }
    matePanel() {
        let e = this.followMon(), t = e ? B(e, this.db) : `夥伴`;
        if (this.mateAsk === `feed`) {
            let e = this.save?.items.kin_fruit ?? 0;
            return `<div class="card"><h3>餵食確認</h3><p>要餵${Q(t)}一顆親緣果嗎？取消不會扣除食物。</p><p>背包親緣果：${e}</p></div><button class="primary" data-act="mate-feed-ok">確定餵食</button><button data-act="mate-feed-no">取消</button>`;
        }
        if (this.mateAsk === `journey` && this.save && e) return `<div class="card"><h3>共同旅程</h3>${wf(this.save, e.uid, t).map(e => `<p>${Q(e)}</p>`).join(``)}</div><button data-act="mate-close">返回</button>`;
        let n = e ? Cf(e.affection) : ``, r = n && this.save?.bondMoves?.includes(e?.uid ?? ``) ? `<p>已解鎖親密動作：${Q(n)}</p>` : ``;
        return `<div class="card"><h3>陪伴</h3><p>${Q(t)}在你身邊。摸頭不會消耗道具。</p>${r}</div><button class="primary" data-act="mate-pet">摸頭</button><button data-act="mate-feed">餵食</button><button data-act="mate-journey">共同旅程</button><button data-act="mate-close">返回</button>`;
    }
    scoutPanel() {
        let e = this.scoutRows ?? [], t = e.map(e => {
            let t = this.artUrl(e.speciesId);
            return `<div class="scoutrow">${t ? `<img class="dexart${e.seen || e.caught ? `` : ` shadow`}" ${C45.attr(t)} alt="">` : ``}<span>${Q(e.seen || e.caught ? e.name : `？？？`)}</span><small>${Q(vf(e))}　等級 ${e.min} 至 ${e.max}</small></div>`;
        }).join(``);
        return `<div class="card"><h3>偵查結果</h3><p>${Q(_f(e))}</p>${t || `<p>附近暫時沒有野生萌伴的蹤跡。</p>`}</div><button class="primary" data-act="scout-close">收下情報</button>`;
    }
    skillAskPanel() {
        let e = this.followMon(), t = e ? this.db.speciesById.get(e.speciesId) : void 0, n = !!t && na(t) === `小型`, r = mf.map(e => `<button data-act="partner-skill" data-arg="${e}">${e}</button>`).join(``);
        return `<div class="card"><h3>夥伴技</h3><p>${n ? `${ea}。請選擇要發動的探索。` : `請選擇要發動的尋寶、採集或偵查。`}</p></div>${r}<button data-act="skill-close">返回</button>`;
    }
    settleCardPanel() {
        let e = this.settleCard;
        if (!e) return ``;
        let t = e.open ? e.details.map(e => `<p>${Q(e)}</p>`).join(``) : `<p>${Q(e.summary)}</p>`, n = e.details.length > 1 ? `<button data-act="settle-more">${e.open ? `收起明細` : `展開明細`}</button>` : ``, r = e.path === `全滅` || e.path === `認輸` ? `<button data-act="train-nav">前往練功區域</button>` : ``;
        return `<div class="card settlecard"><h3>${Q(e.title)}</h3>${t}</div>${n}${r}<button class="primary" data-act="settle-ok">確認</button>`;
    }
    catchResultPanel() {
        let e = this.catchResult;
        if (!e) return ``;
        let t = this.db.speciesById.get(e.speciesId), n = (t?.types ?? []).map(e => this.db.typeById.get(e)?.name ?? e).join(`、`);
        return `<div class="card catchresult">${e.art ? `<img class="summaryart" ${C45.attr(e.art)} alt="">` : ``}<h3>收服成功</h3>${e.first ? `<p>圖鑑新登錄！首次收服${Q(t?.name ?? `萌伴`)}，成就慶祝。</p>` : ``}<p>${Q(e.dest === `送往育幼所` ? `隊伍已滿，新夥伴先送往育幼所。` : `新夥伴已加入隊伍。`)}</p><p>新夥伴：${Q(t?.name ?? `夥伴`)}</p><p>屬性：${Q(n || `無`)}</p><p>等級 ${e.level}</p><p>加入位置：${Q(e.dest)}</p><p>新夥伴狀態：生命 ${e.hp}／${e.maxHp}</p><p>原隊伍恢復結果：${Q(e.partyHp)}</p><p>首次同行提示：可以先看看新夥伴，再決定要不要取名。</p><p>可以幫新夥伴取個名字，也可以略過並使用原名。</p><input id="catch-nick" maxlength="8" value="${Q(this.catchNick)}" placeholder="${Q(t?.name ?? `夥伴`)}"></div><button class="primary" data-act="catch-name">寫入名字</button><button data-act="catch-skip">略過命名</button>`;
    }
    challengePanel() {
        let e = this.db.trainerById.get(this.challengeAsk);
        if (!e) return ``;
        let t = Wu(e), n = e.id === `g9`, r = n && this.save ? Y_(this.save, t.recommend) : ``, i = this.save ? Ra(this.save, e.party[0]?.speciesId ?? 0, this.db) : [], a = [ ...zu({
            id: e.id,
            name: e.name,
            hard: n,
            suggestLevel: t.recommend,
            enemyMin: t.enemyMin,
            enemyMax: t.enemyMax,
            partyNote: r
        }), `敵方等級：${e.party.map(e => `等級 ` + e.level).join(`、`)}`, ...i ], o = n ? Hu : Vu;
        return `<div class="card challengeask">${a.map(e => `<p>${Q(e)}</p>`).join(``)}</div><button class="primary" data-act="challenge-yes">${Bu}</button><button data-act="challenge-no">${o}</button>`;
    }
    minePanel() {
        return `<div class="card challengeask">${Zu(this.save?.party.find(e => !e.isEgg)?.level ?? 0).map(e => `<p>${Q(e)}</p>`).join(``)}</div><button class="primary" data-act="mine-yes">${Qu}</button><button data-act="mine-no">${$u}</button>`;
    }
    partyPanel() {
        let e = this.save;
        if (!e) return ``;
        let t = this.db.rules.partySize;
        this.partySel && e.party.some(e => e.uid === this.partySel) || (this.partySel = e.party[e.follower]?.uid ?? e.party[0]?.uid ?? ``);
        let n = e.party.find(e => e.uid === this.partySel) ?? e.party[0], r = e.party[0]?.uid ?? ``, i = n ? this.partyDetail(n, n.uid === r) : `<div class="partyhero card"><p>還沒有同行的萌伴</p></div>`, a = Array.from({
            length: t
        }, (t, n) => e.party[n] ?? null).map(e => this.partySlot(e, r)).join(``);
        return `<div class="card"><p>${Q(lr)}</p></div><div class="partylayout"><div class="partygrid">${a}</div>${i}</div>`;
    }
    typeTags(e) {
        return (this.db.speciesById.get(e)?.types ?? []).map(e => `<span class="tag">${Q(this.db.typeById.get(e)?.name ?? e)}</span>`).join(``);
    }
    hpBar(e, t) {
        let n = t > 0 ? Math.max(0, Math.min(1, e / t)) : 0, r = n < .25 ? `#c44536` : n < .5 ? `#e2b143` : `#3f8f4e`;
        return `<div class="hp partyhp"><i style="width:${Math.round(n * 100)}%;background:${r}"></i></div><small>${e}／${t}</small>`;
    }
    compactBadges(e) {
        let t = __(e, this.db, this.save?.steps ?? 0), n = t.traits.map(e => `<span class="badge">${Q(e.name)}</span>`).join(``) || `<span class="badge">無詞條</span>`;
        return `<div class="badgerow"><span class="badge">${Q(Fo(e, this.db))}</span>${this.typeTags(e.speciesId)}<span class="badge">個性 ${Q(t.personality)}</span></div><div class="badgerow">${n}<span class="badge">親密 ${t.affection}</span><span class="badge">潛水 ${Q(t.dive)}</span><span class="badge">騎乘 ${Q(t.ride)}</span></div>`;
    }
    compactStats(e) {
        let t = Hr(e, this.db, this.save?.skills ?? []), n = {
            hp: `生命`,
            patk: `物攻`,
            pdef: `物防`,
            satk: `特攻`,
            sdef: `特防`,
            spe: `速度`
        }, r = Math.max(1, ...this.db.stats.map(e => t[e.id]));
        return `<div class="statgrid">${this.db.stats.map(e => {
            let i = t[e.id], a = Math.max(8, Math.round(i / r * 100));
            return `<div class="statmini"><span>${n[e.id] ?? e.name}</span><i style="width:${a}%"></i><b>${i}</b></div>`;
        }).join(``)}</div>`;
    }
    skillCards(e) {
        Nr(e, this.db);
        let t = new Set(e.equippedSkillIds ?? e.moves), n = Rr(e).map(n => {
            let r = zr(n, this.db), i = t.has(n), a = this.skillJump === n ? ` jump` : ``, o = this.skillFocus === n ? ` focus` : ``;
            return `<button class="movecard${i ? ` on` : ` bench`}${a}${o}" data-act="skill-toggle" data-arg="${Q(e.uid)}|${Q(n)}" title="${Q(r.desc)}"><em>${i ? `出戰中` : `備用`}</em><b>${Q(r.name)}</b><span>${Q(r.type)}／${Q(r.kind)}／威力 ${r.power}</span></button>`;
        }).join(``), r = this.skillFocus && (e.learnedSkillIds ?? e.moves).includes(this.skillFocus) ? this.skillFocus : Rr(e)[0] ?? ``, i = r ? zr(r, this.db) : null;
        return `<div class="skillhead">招式庫　出戰最多四招</div><div class="skillgrid">${n}</div>${i ? `<p class="movedesc">${Q(i.name)}　${Q(i.desc)}</p>` : ``}`;
    }
    partyDetail(e, t) {
        let n = e.isEgg ? void 0 : this.artUrl(e.speciesId), r = n ? `<img class="partyheroart" ${C45.attr(n)} alt="">` : ``;
        if (e.isEgg) return `<div class="partyhero card">${r}<h3>蛋</h3></div>`;
        let i = Hr(e, this.db, this.save?.skills ?? []), a = t ? `<button class="primary" disabled>目前首發</button>` : `<button class="primary" data-act="lead" data-arg="${Q(e.uid)}">設為首發</button>`;
        return `<div class="partyhero card">${t ? `<em class="leadmark">首發</em>` : ``}<div class="partyheroart-wrap">${r}</div><h3>${Q(B(e, this.db))}　等級 ${e.level}</h3>${this.compactBadges(e)}${this.companionNotes(e)}${this.hpBar(e.hp, i.hp)}<p class="evolve-gap">${Q(Po(e, this.db))}</p>${this.compactStats(e)}${this.skillCards(e)}<div class="partyacts">${a}</div></div>`;
    }
    partySlot(e, t) {
        if (!e) return `<div class="partyslot empty">空隊伍格</div>`;
        let n = e.isEgg ? void 0 : this.artUrl(e.speciesId), r = n ? `<img ${C45.attr(n)} alt="">` : ``, i = e.isEgg ? null : Hr(e, this.db, this.save?.skills ?? []), a = e.uid === t ? `<button class="primary" disabled>首發</button>` : `<button data-act="lead" data-arg="${Q(e.uid)}">設為首發</button>`, o = e.uid === t ? `<em class="leadmark">首發</em>` : ``;
        return `<div class="partyslot${this.partySel === e.uid ? ` on` : ``}">${o}<button data-act="party-select" data-arg="${Q(e.uid)}">${r}<b>${Q(e.isEgg ? `蛋` : B(e, this.db))}</b><span>等級 ${e.level}</span>${i ? this.hpBar(e.hp, i.hp) : ``}<small>${Q(Po(e, this.db))}</small></button>${a}</div>`;
    }
    noteSkills(e, t, n) {
        let r = B(e, this.db), i = t => this.db.speciesById.get(e.speciesId)?.learnset.find(e => e.move === t)?.level ?? e.level;
        for (let e of t.moves) {
            let t = this.db.moveById.get(e)?.name ?? e;
            n.push(`${r}升到 ${i(e)} 級，學會了新招式【${t}】！`), this.noteSystem(`${r}領悟了新招式【${t}】`);
        }
        for (let e of t.offers) {
            let t = this.db.moveById.get(e.moveId)?.name ?? e.moveId;
            n.push(`${r}升到 ${e.level} 級，學會了新招式【${t}】！`), this.noteSystem(`${r}領悟了新招式【${t}】`), 
            this.skillOffers.push(e);
        }
    }
    afterSkillNotes() {
        this.skillOffers.length ? (this.mode = `learn`, this.lines = [], this.render()) : this.courierSave()?.pendingOverflow ? this.openCourier() : this.render();
    }
    learnPanel() {
        let e = this.skillOffers[0], t = e ? this.findMon(e.uid) : null;
        if (!e || !t) return `<button data-act="skill-skip">暫不替換</button>`;
        let n = (t.equippedSkillIds ?? t.moves).map((e, t) => `<button data-act="skill-replace" data-arg="${t}">替換　${Q(Br(e, this.db))}</button>`).join(``);
        return `<div class="card"><h3>習得新招式</h3><p>${Q(Br(e.moveId, this.db))}</p><p>出戰招式已滿四招，要替換哪一招？</p></div>${n}<button data-act="skill-skip">暫不替換（先收入已學招式庫）</button>`;
    }
    summaryPanel() {
        let e = this.findMon(this.summaryUid);
        if (!e) return `<button data-act="close">返回</button>`;
        if (e.isEgg) return `<div class="card"><h3>蛋</h3><p>${Q(__(e, this.db, this.save?.steps ?? 0).hatchNote)}</p></div><button data-act="close">返回</button>`;
        let t = this.artUrl(e.speciesId), n = t ? `<img class="partyheroart" ${C45.attr(t)} alt="">` : ``, r = Hr(e, this.db, this.save?.skills ?? []), i = this.save?.party[0]?.uid === e.uid ? `<button class="primary" disabled>目前首發</button>` : `<button class="primary" data-act="lead" data-arg="${Q(e.uid)}">設為首發</button>`;
        return `<div class="summarycompact card"><div class="partyheroart-wrap">${n}</div><h3>${Q(B(e, this.db))}　等級 ${e.level}</h3>${this.compactBadges(e)}${this.companionNotes(e)}${this.hpBar(e.hp, r.hp)}<p class="evolve-gap">${Q(Po(e, this.db))}</p>${this.compactStats(e)}${this.skillCards(e)}<p>${Q(lr)}</p><div class="partyacts">${i}<button data-act="party">返回隊伍</button></div></div>`;
    }
    ownedItems() {
        let e = this.save;
        return e ? Object.entries(e.items).filter(([, e]) => e > 0) : [];
    }
    ensureBagSel() {
        let e = this.ownedItems();
        e.length ? e.some(([e]) => e === this.bagSel) || (this.bagSel = e[0][0]) : this.bagSel = ``;
    }
    companionNotes(e) {
        let t = __(e, this.db, this.save?.steps ?? 0), n = e.traitIds.map(e => `<p>${Q(Xs(this.db.traitById.get(e)))}</p>`).join(``) || `<p>特性：目前沒有特性。</p>`, r = (this.save?.skills ?? []).map(e => `<p>${Q(Zs(e, this.db))}</p>`).join(``);
        return `<div class="card companionnotes"><p>性格　${Q(t.personality)}。${Q(t.personalityFlavor)}</p>${n}${r}<p>${Q($s(e))}</p><p>${Q(ec(e.affection))}</p></div>`;
    }
    bagPanel() {
        let e = this.save;
        if (!e) return ``;
        this.ensureBagSel();
        let t = Ss(this.ownedItems(), this.db.itemById, this.bagTab, this.bagQuery, this.bagSort, this.bagPins), n = ys.map(e => `<button class="${this.bagTab === e ? `on` : ``}" data-act="bag-tab" data-arg="${e}">${e}</button>`).join(``), r = [ `名稱`, `數量` ].map(e => `<button class="${this.bagSort === e ? `on` : ``}" data-act="bag-sort" data-arg="${e}">${e}</button>`).join(``), i = `<div class="bagtools"><div class="bagtabs">${n}</div><input id="bag-q" maxlength="16" placeholder="搜尋道具" value="${Q(this.bagQuery)}"><div class="bagsorts"><span>排序</span>${r}</div></div>`;
        if (!this.ownedItems().length) return `${i}<div class="card"><p>背包是空的</p></div>`;
        let a = ([e, t]) => {
            let n = this.db.itemById.get(e), r = this.bagPins.includes(e) ? `已釘選` : `釘選`;
            return `<button class="bagitem${this.bagSel === e ? ` on` : ``}${this.bagPins.includes(e) ? ` pinned` : ``}" data-act="bag-select" data-arg="${Q(e)}" title="${Q(n?.name ?? e)}">${ps(e)}<b>×${t}</b><small>${r}</small></button>`;
        }, o = this.db.itemById.get(this.bagSel), s = e.items[this.bagSel] ?? 0, c = o ? `<button data-act="bag-pin" data-arg="${Q(o.id)}">${this.bagPins.includes(o.id) ? `取消釘選` : `釘選常用`}</button>` : ``, l = o ? `<aside class="bagdetail"><div class="baghero">${ps(o.id)}</div><h3>${Q(o.name)}</h3><p><span class="tag">${Q(ms(o))}</span>　持有 ×${s}</p><p>${Q(o.desc)}</p><p>使用時機　${Q(hs(o))}</p><p>取得來源　${Q(gs(o, this.db.meta.currency))}</p>${c}${_s(o) ? `<button class="primary" data-act="item" data-arg="${Q(o.id)}">使用</button>` : `<p class="locknote">${o.category === `capture` || o.category === `transform` ? `這件道具要在戰鬥中使用。` : `這件是材料或信物，請拿到對應的地方使用。`}</p>`}</aside>` : ``;
        return `${i}<div class="baglayout"><div class="baglist">${t.map(a).join(``) || `<div class="card"><p>沒有符合的道具</p></div>`}</div>${l}</div>`;
    }
    shopPanel() {
        let e = this.db.shopById.get(this.shopId), t = this.save;
        if (!e || !t) return `<button data-act="close">返回</button>`;
        let n = this.db.meta.currency, r = e.items.map(e => {
            let r = this.db.itemById.get(e.id), i = Is(t.shells, e.price), a = Ls(this.shopQty[e.id] ?? 1, i);
            this.shopQty[e.id] = a;
            let o = Rs(e.price, a), s = i > 0 ? `<button class="primary" data-act="buy" data-arg="${Q(e.id)}">購買</button>` : `<button disabled>海貝不足</button>`;
            return `<article class="tradecard"><div class="tradehead">${ps(e.id)}<h3>${Q(r?.name ?? e.id)}　單價 ${e.price} ${Q(n)}</h3></div><p>功用說明　${Q(r?.desc ?? `旅途用品。`)}</p><p>目前最多可買 ${i} 個</p><div class="buyrow"><button data-act="shop-qty" data-arg="${Q(e.id)}|-1">−</button><span class="qty">${a}</span><button data-act="shop-qty" data-arg="${Q(e.id)}|1">+</button><button data-act="shop-qty" data-arg="${Q(e.id)}|x5">×5</button><button data-act="shop-qty" data-arg="${Q(e.id)}|max">買滿</button><span>總價 ${o} ${Q(n)}</span>${s}</div></article>`;
        }).join(``);
        return `<div class="card"><h3>${Q(e.name)}</h3><p>持有 ${Q(n)} ${t.shells}</p></div>` + r;
    }
    forgePanel() {
        let e = this.db.world.progression, t = this.save;
        if (!t) return `<button data-act="close">返回</button>`;
        let n = Ks(t, this.db), r = this.forgeSource ? qs(this.forgeSource, this.db) : null, i = r ? `<div class="card"><h3>缺料來源</h3><p>${Q(r.name)}</p><p>取得來源：${Q(r.source)}</p><p>所屬地區：${Q(r.place)}</p><button data-act="mat-source-close">關閉來源</button></div>` : ``, a = `<p class="forgesum">可製作 ${n.可製作.length}　材料不足 ${n.材料不足.length}　未解鎖 ${n.未解鎖.length}</p>`, o = [ `可製作`, `材料不足`, `未解鎖` ].map(e => `<section class="forgegroup"><h3>${e}</h3>${n[e].map(n => {
            let r = zs(n, t, this.db), i = e === `可製作`, a = r.map(e => e.ok ? `<li class="enough">${ps(e.id)}<span>${Q(Bs(e))}</span></li>` : `<li class="lack"><button data-act="mat-source" data-arg="${Q(e.id)}">${ps(e.id)}<span>${Q(Bs(e))}　查看來源</span></button></li>`).join(``), o = e === `未解鎖` ? `<button disabled>未解鎖</button>` : i ? `<button class="primary" data-act="craft" data-arg="${Q(n.id)}">鑄造</button>` : `<button disabled>材料不足</button>`;
            return `<article class="tradecard"><div class="tradehead">${ps(n.output.item)}<h3>${Q(n.name)}</h3></div><p>功用說明　${Q(Hs(n, this.db))}</p><p>材料清單</p><ul class="matlist">${a}</ul><p class="${i ? `ready` : `lack`}">${e === `未解鎖` ? `尚未解鎖這道配方` : Q(Vs(r))}</p>${o}</article>`;
        }).join(``) || `<p>這一類目前沒有配方</p>`}</section>`).join(``);
        return `<div class="card"><h3>${Q(e.craftLabel)}</h3><p>把礦石煉成進階收服籠和冒險護具。</p><p>${Q(js)}</p>${a}</div>${i}${o}`;
    }
    daycarePanel() {
        let e = this.activeSave();
        if (!e) return ``;
        let t = e.party.map(e => `<button data-act="store" data-arg="${Q(e.uid)}">存放 ${Q(e.isEgg ? `蛋` : B(e, this.db))}</button>`).join(``), n = e.box.length ? e.box.map(e => `<button data-act="unbox" data-arg="${Q(e.uid)}">取出 ${Q(e.isEgg ? `蛋` : B(e, this.db))}</button>`).join(``) : `<p>育幼院目前沒有寄放的萌伴</p>`, r = e.party.filter(e => !e.isEgg).map(e => `<button data-act="parent" data-arg="${e.uid}">${Q(B(e, this.db))}</button>`), i = e.daycareEgg ? `<p>${Q(__(e.daycareEgg, this.db, e.steps).hatchNote)}</p>` : ``, a = e.daycare.map(e => `<button data-act="takeback" data-arg="${e.uid}">接回 ${Q(B(e, this.db))}</button>`).join(``);
        return `<div class="card"><h3>育幼院存放與取出</h3><p>${Q(lr)}</p><p>請在這裡辦理寄放或領回。隊伍至少留一位。</p></div><div class="card"><h3>存放</h3>${t || `<p>隊伍是空的</p>`}</div><div class="card"><h3>取出</h3>${n}</div><div class="card"><h3>育幼休息</h3><p>選兩位，隊伍裡至少留一位。需要時也可以請我幫整隊回復體力。</p>${i}</div>` + r.join(``) + a + `<button data-act="close">返回</button>`;
    }
    activeSave() {
        return this.zoneNet && this.serverSave ? this.serverSave : this.save;
    }
    courierSave() {
        return this.activeSave();
    }
    openCourier() {
        this.mode = `courier`, this.courierAskRelease = !1, this.lines = [], this.render();
    }
    phoneLines() {
        let e = this.activeSave();
        return e ? (e.phoneLines ??= [], e.phoneLines) : [];
    }
    phoneQuote() {
        return this.region ? vr(this.region) : null;
    }
    phoneFace(e) {
        return e === `nanny` || e === `mishu` || e === `smith` || e === `shopkeep` ? `<img class="phoneface" src="${Q(pl(e))}" alt="">` : `<span class="phoneface letter">${Q(ro(e)?.name.slice(0, 1) ?? `友`)}</span>`;
    }
    phoneCard(e) {
        let t = e.presence === `上線中` ? `on` : e.presence === `已離線` ? `off` : `stay`, n = e.demo ? `<small class="phonedemo">示例好友</small>` : ``, r = e.kind === `村鎮人物` ? `<span class="phonebadge">常駐可聯絡</span>` : `<i class="phonedot ${t}"></i>${Q(ao(e))}`;
        return `<article class="phonecard${this.phoneChat === e.id ? ` on` : ``}"><div class="phonewho">${this.phoneFace(e.id)}<div><strong>${Q(e.name)}</strong><p>${Q(e.title)}</p>${n}<p class="phonestat">${r}</p></div></div><div class="phoneacts"><button data-act="phone-msg" data-arg="${Q(e.id)}">傳簡訊</button><button data-act="phone-call" data-arg="${Q(e.id)}">語音通話</button></div></article>`;
    }
    phoneFeePage() {
        let e = this.activeSave(), t = this.phoneQuote();
        if (!e || !t) return `<div class="card"><p>目前讀不到所在區域</p></div>`;
        let n = yr().map(e => `<tr><td>${e.distanceTier}</td><td>${e.dangerTier}</td><td>${e.fee.base}</td><td>${e.fee.distanceFee}</td><td>${e.fee.dangerFee}</td><td>${e.fee.total}</td></tr>`).join(``);
        return `<div class="phoneshell"><div class="phonehead"><strong>手機聯絡育幼師</strong><button data-act="phone-fee-back">返回</button></div><div class="card"><p>目前所在區域：${Q(t.areaName)}</p><p>最近育幼院：${Q(t.nurseryName)}</p><p>距離等級：${t.distanceTier}</p><p>區域危險程度：${t.dangerTier}</p><p>預估代運費：${t.fee.total} 金幣</p><p>${Q(kr(t.fee))}</p><p>目前持有金幣 ${e.shells}</p></div><div class="card"><h3>規則說明</h3><p>${Q(ur)}</p></div><div class="card"><h3>完整費率對照表</h3><table class="ratetable"><thead><tr><th>距離</th><th>危險</th><th>基礎出勤費</th><th>距離加費</th><th>危險程度加給</th><th>合計代運費</th></tr></thead><tbody>${n}</tbody></table></div></div>`;
    }
    phoneCallPage() {
        let e = this.phoneCall, t = e ? ro(e.contactId) : void 0, n = this.phoneQuote(), r = this.activeSave();
        if (!e || !t) return ``;
        if (e.phase === `離線無法接通`) return `<div class="phoneshell phonecall"><div class="phonehead"><strong>語音通話</strong></div><div class="callbody">${this.phoneFace(t.id)}<h3>${Q(t.name)}</h3><p>${Q(t.kind)}</p><p class="callhint">${Q(Qa)}</p><button class="primary" data-act="phone-to-msg" data-arg="${Q(t.id)}">改寄簡訊留言</button><button data-act="phone-hang">返回聯絡人</button></div></div>`;
        let i = e.phase === `撥號中` ? `撥號中` : mo(this.timeMs - e.startedAt), a = !!r && r.party.length >= this.db.rules.partySize, o = n ? lo(t, n, a) : [ `通話已接通。` ], s = t.id === `nanny` && n && r ? `<div class="card callfee"><h3>目前區域代運費試算</h3><p>目前所在區域：${Q(n.areaName)}</p><p>最近育幼院：${Q(n.nurseryName)}</p><p>距離等級：${n.distanceTier}　區域危險程度：${n.dangerTier}</p><p>預估代運費：${n.fee.total} 金幣</p><p>${Q(kr(n.fee))}</p><p>目前持有金幣 ${r.shells}</p><button data-act="phone-fee">查看完整費率</button></div>` : ``, c = e.muted ? `麥克風已靜音` : `麥克風開啟`, l = e.speaker ? `擴音開啟` : `擴音關閉`;
        return `<div class="phoneshell phonecall"><div class="phonehead"><strong>${e.phase === `撥號中` ? `撥號中` : `語音通話中`}</strong></div><div class="callbody">${this.phoneFace(t.id)}<h3>${Q(t.name)}</h3><p>${Q(t.kind)}</p><p id="callclock">${Q(i)}</p><div class="calllines">${o.map(e => `<p>${Q(e)}</p>`).join(``)}</div>${s}</div><div class="callacts"><button data-act="phone-mute">${c}</button><button data-act="phone-speaker">${l}</button><button class="hangup" data-act="phone-hang">掛斷</button></div></div>`;
    }
    phoneChatPage() {
        let e = ro(this.phoneChat);
        if (!e) return ``;
        let t = po(this.phoneLines(), e.id).map(t => {
            let n = t.offlineNote ? `<small>${Q(`已送出離線留言`)}</small>` : ``;
            return `<p class="phoneline ${t.from === `我` ? `mine` : `theirs`}"><b>${t.from === `我` ? `我` : Q(e.name)}</b>${Q(t.text)}${n}</p>`;
        }).join(``) || `<p class="phoneempty">還沒有留言，可以先寄一則簡訊。</p>`;
        return `<div class="phonechat"><div class="phonehead"><strong>${Q(e.name)}</strong><span>${Q(e.kind)}　${Q(ao(e))}</span></div><div class="phonelog">${t}</div><div class="phonecompose"><input id="phone-text" maxlength="80" value="${Q(this.phoneDraft)}" placeholder="輸入簡訊留言"><button class="primary" data-act="phone-send">寄出</button></div></div>`;
    }
    phonePanel() {
        if (!this.activeSave()) return `<div class="card"><p>目前讀不到存檔</p></div>`;
        if (this.phoneCall) return this.phoneCallPage();
        if (this.phoneFee) return this.phoneFeePage();
        if(!this.v44Contacts && !this.phoneChat) return phoneGrid(this);
        let e = Xa.map(e => `<button class="phonetab${this.phoneTab === e ? ` on` : ``}" data-act="phone-tab" data-arg="${e}">${e}</button>`).join(``), t = ``;
        t = this.phoneTab === `公會` ? `<div class="card guildcard"><h3>公會</h3><p>${Q(Za.notice)}</p><p>成員名單：${Za.members.length} 人</p></div>` : (this.phoneTab === `玩家好友` ? `<p class="phonenote">以下為示例好友與測試範例資料，不是真人連線名單，可立即測試上線中與已離線兩種情境。</p>` : `<p class="phonenote">已認識的晨露鎮常駐人物，可隨時傳簡訊或撥打語音通話。</p>`) + no(this.phoneTab).map(e => this.phoneCard(e)).join(``);
        let n = this.phoneChat ? this.phoneChatPage() : `<div class="phonechat idle"><p>點選聯絡人的「傳簡訊」，即可在這裡留言。玩家好友無論上線或離線都能寄出。</p></div>`;
        return `<div class="phoneshell"><div class="phonehead"><strong>通訊錄</strong><button data-act="v44-home">手機首頁</button></div><div class="phonetabs">${e}</div><div class="phonesplit"><div class="phonebody">${t}</div>${n}</div></div>`;
    }
    stepPhoneCall() {
        let e = this.phoneCall;
        if (e && this.mode === `phone`) {
            if (e.phase === `撥號中` && this.timeMs - e.dialAt >= 900) e.phase = `通話中`, e.startedAt = this.timeMs, 
            this.render(); else if (e.phase === `通話中`) {
                let t = this.ui.panel.querySelector(`#callclock`);
                t && (t.textContent = mo(this.timeMs - e.startedAt));
            }
        }
    }
    openPhone() {
        this.save && !this.battle && this.mode !== `title` && this.mode !== `name` && this.mode !== `quiz` && this.mode !== `pick` && this.mode !== `opening` && (this.mode = `phone`, 
        this.lines = [], this.after = null, this.phoneCall = null, this.phoneFee = !1, this.render());
    }
    courierBody() {
        let e = this.courierSave(), t = this.region, n = e?.pendingOverflow;
        if (!e || !t || !n) return `<div class="card"><p>目前沒有需要代運的萌伴</p></div>`;
        let r = vr(t), i = [ `<button class="courierpick${this.courierPick === n.uid ? ` on` : ``}" data-act="courier-pick" data-arg="${Q(n.uid)}">剛捕獲　${Q(n.isEgg ? `蛋` : B(n, this.db))}　等級 ${n.level}</button>`, ...e.party.map(e => `<button class="courierpick${this.courierPick === e.uid ? ` on` : ``}" data-act="courier-pick" data-arg="${Q(e.uid)}">身上同行　${Q(e.isEgg ? `蛋` : B(e, this.db))}　等級 ${e.level}</button>`) ].join(``);
        return `<div class="card compact"><p>隊伍已滿，新捕獲的萌伴不能免費自動寄放。</p><p>目前所在區域：${Q(r.areaName)}　最近育幼院：${Q(r.nurseryName)}</p><p>距離等級：${r.distanceTier}　區域危險程度：${r.dangerTier}</p></div><div class="card compact"><h3>代運費用明細</h3><p>基礎出勤費 ${r.fee.base}　距離加費 ${r.fee.distanceFee}　危險程度加給 ${r.fee.dangerFee}</p><p>${Q(kr(r.fee))}</p><p>合計代運費 ${r.fee.total} 金幣　目前持有金幣 ${e.shells}</p></div><div class="card compact"><h3>請選一隻交給育幼師代運</h3><p>可從剛捕獲的新萌伴與身上六隻裡選一隻。</p><div class="couriergrid">${i}</div></div>`;
    }
    courierActions() {
        let e = this.courierSave(), t = this.region;
        if (!e || !t || !e.pendingOverflow) return ``;
        let n = Sr(e, vr(t).fee.total);
        return (this.courierPick ? n ? `<button class="primary" data-act="courier-pay">確認付款並代運</button>` : `<button disabled>金幣不足</button>` : `<button disabled>請先選一隻交給育幼師</button>`) + (this.courierAskRelease ? `<div class="card compact"><p>確定要放棄收編並當場放生嗎？放生後無法復原。</p><button data-act="courier-release-ok">確定放生</button><button data-act="courier-release-no">先不要</button></div>` : `<button data-act="courier-release">放棄收編並當場放生</button>`);
    }
    dexPanel() {
        const gallery=this.catalog45!==false;
        let e = this.save, t = new Set(e?.caught ?? []), n = new Set([ ...e?.seen ?? [], ...e?.caught ?? [] ]), pool = this.db.species.filter(e => gallery ? C45.matches(e,this.dexQuery,this.dexType,this.db) : es(e, this.dexQuery, this.dexType, this.dexStatus, t, n));
        if(gallery && pool.length && !pool.some(s=>s.id===this.dexPick)) this.dexPick=pool[0].id;
        let r = pool.map(n => {
            let r = gallery || Zo(e, n.id), i = this.artUrl(n.id), a = i ? `<img class="dexart${r ? `` : ` shadow`}" ${C45.attr(i)} alt="">` : ``, o = gallery ? C45.caption(n) : r ? t.has(n.id) ? `已收服` : `已見過` : `未發現`;
            return `<button class="dexcell${n.id === this.dexPick ? ` on` : ``}" data-act="dex-pick" data-arg="${n.id}">${a}<span>${Q(Qo(n, r))}</span>${o ? `<small>${o}</small>` : ``}</button>`;
        }), i = gallery ? C45.typeOptions(this.db,this.dexType) : `<option value="">全部屬性</option>` + this.db.types.map(e => `<option value="${Q(e.id)}"${this.dexType === e.id ? ` selected` : ``}>${Q(e.name)}</option>`).join(``), a = (e, t) => `<button class="${this.dexStatus === e ? `primary` : ``}" data-act="dex-status" data-arg="${e}">${t}</button>`, o = `<div class="dextools">${C45.tabs(gallery,Q(cs(e,this.db)),r.length)}<input id="dex-q" maxlength="16" placeholder="搜尋編號或名字" value="${Q(this.dexQuery)}"><select id="dex-type">${i}</select><div class="dexstatus" ${gallery?"hidden":""}>${a(`all`, `全部`)}${a(`unseen`, `未發現`)}${a(`seen`, `已見過`)}${a(`caught`, `已收服`)}${a(`open`, `已開放`)}${a(`locked`, `未開放剪影`)}</div></div>`, s = this.touchUi();
        return s && this.dexDetailOpen ? `<div class="dexlayout dexnarrow detail"><button data-act="dex-list">返回清單</button>${this.dexDetail()}</div>` : s ? `${o}<div class="dexlayout dexnarrow list"><div class="dexgrid">${r.join(``) || `<div class="card"><p>沒有符合的萌伴</p></div>`}</div></div>` : `${o}<div class="dexlayout"><div class="dexgrid">${r.join(``) || `<div class="card"><p>沒有符合的萌伴</p></div>`}</div>${this.dexDetail()}</div>`;
    }
    dexDetail() {
        let e = this.db.speciesById.get(this.dexPick) ?? this.db.species[0];
        if (!e) return ``;
        let t = this.save, n = e.id.toString().padStart(3, `0`), r = this.artUrl(e.id);
        if (this.catalog45!==false) return C45.plate(e,r,this.db,Zo(t,e.id),t?.caught?.includes(e.id));
        if (!Zo(t, e.id)) return `<article class="dexdetail card"><div class="dexhero-wrap glow">${r ? `<img class="dexhero shadow" ${C45.attr(r)} alt="">` : ``}</div><h3>${n}　？？？</h3><p>${$o}</p></article>`;
        let i = r ? `<img class="dexhero${e.implemented ? `` : ` shadow`}" ${C45.attr(r)} alt="">` : ``, a = e.types.map(e => {
            let t = this.db.typeById.get(e);
            return `<span class="typebadge" style="background:${Q(t?.color ?? `#8a6232`)}">${Q(t?.name ?? e)}</span>`;
        }).join(``), o = Fo({
            speciesId: e.id,
            level: 1
        }, this.db), s = ns(e).map(e => `<div class="statrow"><span>${e.label}</span><i style="width:${Math.max(6, Math.round(e.value / 160 * 100))}%"></i><b>${e.value}</b></div>`).join(``), c = e.learnset.map(e => {
            let t = this.db.moveById.get(e.move), n = t ? this.db.typeById.get(t.type) : void 0;
            return `<div class="learnrow"><span class="lvbadge">${e.level}級</span><b>${Q(t?.name ?? e.move)}</b><span class="typebadge" style="background:${Q(n?.color ?? `#8a6232`)}">${Q(n?.name ?? ``)}</span><span class="powerbadge">威力 ${t?.power ?? 0}</span></div>`;
        }).join(``), l = os(t, e.id), u = !!t?.caught.includes(e.id), d = u && l ? `已收服　最高等級 ${l.level}` : u ? `已收服` : e.implemented ? `尚未收服` : `後續開放區域`, f = e.implemented ? `<button class="primary" data-act="dex-cry">試聽叫聲</button>` : `<p class="locknote">後續開放區域</p>`, p = e.implemented ? e.desc : `${e.name}的身影還只是剪影，後續開放區域才會正式登場。`, m = rs(e, this.db), h = m.length <= 1 ? `<span class="evopill">單階型態（無進化分支）</span>` : m.map((e, t) => {
            let n = m[t + 1], r = `<span class="evopill">${Q(e.name)}</span>`;
            return n ? `${r}<span class="evoarrow">${Q(e.evolveLevel ? `${e.evolveLevel}級` : `進化`)} →</span>` : r;
        }).join(``);
        return `<article class="dexdetail card"><header class="dexhead"><div class="dexhero-wrap glow">${i}</div><div><p class="dexnum">${n}</p><h3>${Q(e.name)}</h3><p>${Q(e.epithet)}</p><div class="badgerow">${a}<span class="badge">${Q(o)}</span><span class="badge">${Q(d)}</span></div>${f}</div></header><section class="dexcard"><div class="dexcardhead"><h4>基礎能力</h4><span class="totalbadge">種族值總和 ${ts(e)}</span></div><div class="statbars">${s}</div></section><section class="dexcard"><h4>生態與進化</h4><div class="inforow"><span class="badge">棲息地</span><span>${Q(e.habitat || `未開放`)}</span></div><div class="inforow"><span class="badge">出現時段</span><span>${Q(ls(e))}</span></div><div class="inforow"><span class="badge">天氣偏好</span><span>${Q(us(e))}</span></div><div class="inforow"><span class="badge">取得方式</span><span>${Q(is(e, this.db))}</span></div><div class="inforow"><span class="badge">收服喜好</span><span>${Q(as(e))}</span></div><div class="inforow"><span class="badge">進化條件</span><span>${Q(ds(e, this.db))}</span></div><div class="inforow"><span class="badge">進化路線</span><div class="evorow">${h}</div></div></section><section class="dexcard"><h4>招式學習表</h4><div class="learnlist">${c}</div></section><blockquote class="dexquote">${Q(p)}</blockquote></article>`;
    }
    paintDexPick() {
        let e = this.ui.panel.querySelector(`.dexgrid`), t = e instanceof HTMLElement ? e.scrollTop : 0;
        gc(e instanceof HTMLElement ? e : null, () => {
            this.ui.panel.querySelectorAll(`.dexcell`).forEach(e => {
                e.classList.toggle(`on`, e.getAttribute(`data-arg`) === String(this.dexPick));
            });
            let e = this.ui.panel.querySelector(`.dexdetail`);
            e && (e.outerHTML = this.dexDetail());
        });
        let n = () => {
            let e = this.ui.panel.querySelector(`.dexgrid`);
            e instanceof HTMLElement && (e.scrollTop = t);
            let n = this.ui.panel.querySelector(`.dexcell.on`);
            n instanceof HTMLElement && n.focus({
                preventScroll: !0
            });
        };
        n(), requestAnimationFrame(n);
    }
    renderBagKeep() {
        let e = document.activeElement, t = e instanceof HTMLInputElement && e.id === `bag-q` ? e.selectionStart : null;
        this.render();
        let n = this.ui.panel.querySelector(`#bag-q`);
        n instanceof HTMLInputElement && (n.focus(), t != null && n.setSelectionRange(t, t));
    }
    battleFocus() {
        return this.presenting ? this.lungeSide ?? this.moveFxSide : 0;
    }
    placeName() {
        return this.region?.name ?? this.db.placeById.get(this.save?.map ?? ``)?.name ?? `未知地點`;
    }
    partySummary() {
        return this.save?.party.length ? this.save.party.map(e => e.isEgg ? `蛋` : B(e, this.db) + `　等級 ` + e.level).join(`、`) : `隊伍是空的`;
    }
    debugText() {
        return hc({
            place: this.placeName(),
            party: this.partySummary(),
            play: pc(this.save?.playMs ?? 0)
        });
    }
    savePanel() {
        let e = this.save;
        return e ? `<div class="card"><h3>存檔管理</h3><p>快速寫入只保存目前進度。這裡用來查看存檔內容，不會重複覆蓋。</p><p>存檔時間：${Q(e.savedAt ? mc(e.savedAt) : `尚未寫入`)}</p><p>所在地點：${Q(this.overlay47?.place?.()||this.placeName())}</p><p>隊伍摘要：${Q(this.partySummary())}</p><p>累計遊玩時數：${Q(pc(e.playMs ?? 0))}</p><p>保存位置為此瀏覽器與目前網址。更新前備份只保留在本機。</p></div>${saveActions}<button class="primary" data-act="save-quick">快速寫入</button><button data-act="close">返回</button>` : `<div class="card"><p>目前沒有存檔</p></div>`;
    }
    renderDexKeep() {
        let e = document.activeElement, t = e instanceof HTMLInputElement && e.id === `dex-q` ? e.selectionStart : null;
        this.render();
        let n = this.ui.panel.querySelector(`#dex-q`);
        n instanceof HTMLInputElement && (n.focus(), t != null && n.setSelectionRange(t, t));
    }
    openDex() {
        this.save && !this.battle && this.mode !== `title` && this.mode !== `name` && this.mode !== `quiz` && this.mode !== `pick` && this.mode !== `opening` && (this.mode = `dex`, 
        this.lines = [], this.after = null, this.db.speciesById.get(this.dexPick) || (this.dexPick = 1), 
        this.render());
    }
    questPanel() {
        let e = this.save, t = l_(e), n = t ? `<div class="card"><h3>${Q(t.title)}</h3><p>${Q(t.name)}</p><p>當前目標：${Q(t.goal)}</p><p>目的地：${Q(t.place)}　對象：${Q(t.person)}</p><p>導航：${Q(t.nav)}</p></div>` : `<div class="card"><h3>下一個主線目標</h3><p>第一章主線已完成，可以繼續自由探索。</p></div>`, r = a_(e).map(({quest: t, state: n}) => {
            let r = s_(e, t, n), i = n === `未開放` ? `<details class="questfold"><summary>尚未開放，展開看條件</summary><p>委託描述：這項委託尚未開放。</p><p>開放條件：完成前一項委託後才會出現。</p></details>` : n === `已完成` ? `<p>劇情回顧：${Q(t.desc)}</p>` : `<p>委託描述：${Q(t.desc)}</p><p>當前目標：${Q(r.goal)}</p><p>目的地：${Q(r.place)}　對象：${Q(r.person)}　地圖：${Q(r.place)}</p><p>導航：${Q(r.nav)}</p>`, a = n === `已完成` ? `<p>獎勵紀錄：${Q(t.doneTalk)}</p>` : `<p>交付領獎：達成條件並交付後才會顯示。</p>`, o = n === `未開放` || n === `已完成` ? `` : `<button data-act="quest-track" data-arg="${Q(t.id)}">${this.questTrack === t.id ? `追蹤中` : `追蹤這項委託`}</button>`, s = t.later ? `◇ 支線` : `◆ 主線`;
            return `<article class="card questcard" data-state="${Q(n)}"><h3>${s}　${Q(t.name)}</h3><p class="queststate">${Q(n)}</p>${i}${a}${o}</article>`;
        }), i = this.questTrack ? `<p class="tracknote">目前追蹤：${Q(a_(e).find(e => e.quest.id === this.questTrack)?.quest.name ?? `委託`)}</p>` : ``, a = e ? Of(e) : {
            done: 0,
            total: 5
        }, o = e ? kf(e, this.db).map(e => `<p>${Q(e)}</p>`).join(``) : ``;
        return i + n + `<div class="card"><h3>探索進度</h3><p>已完成 ${a.done}／${a.total}</p>${o}</div>` + r.join(``) + `<button data-act="close">返回</button>`;
    }
    skillPanel() {
        let e = this.save?.skills ?? [];
        return this.db.skills.map(t => `<div class="card"><h3>${Q(t.name)}${e.includes(t.id) ? ` ●` : ``}</h3><p>${Q(t.desc)}</p><p>${Q(Zs(t.id, this.db))}</p></div>`).join(``) + `<button data-act="close">返回</button>`;
    }
    mapPanel() {
        let e = a1(this.save), t = new Set, n = e.flatMap(n => n.links.map(r => {
            let i = [ n.id, r ].sort().join(`:`);
            if (t.has(i)) return ``;
            t.add(i);
            let a = e.find(e => e.id === r);
            return a ? `<line class="road${n.state !== `已探索` || a.state !== `已探索` ? ` dim` : ``}" x1="${n.x}" y1="${n.y}" x2="${a.x}" y2="${a.y}" />` : ``;
        })).join(``), r = e.map(e => {
            let t = e.state === `未開放（後續版本）`, n = e.state === `已探索` ? `` : `<circle class="fog" cx="${e.x}" cy="${e.y}" r="34" />`, r = t ? `<g class="lockicon" transform="translate(${e.x - 7} ${e.y - 30})" aria-hidden="true"><rect x="1" y="7" width="12" height="9" rx="1.5" /><path d="M3.5 7 V5.2 a3.5 3.5 0 0 1 7 0 V7" /></g>` : ``;
            return `${n}${t ? `<path class="node dim" d="M${e.x - 16} ${e.y + 8} L${e.x} ${e.y - 14} L${e.x + 16} ${e.y + 8} Z" />` : `<circle class="node ${e.state === `已探索` ? `` : `dim`}" cx="${e.x}" cy="${e.y}" r="16" />`}<text x="${e.x}" y="${e.y + 36}">${Q(e.name)}</text>${r}`;
        }).join(``), i = e.find(e => e.id === this.mapPick) ?? e.find(e => e.id === this.save?.map) ?? e[0], a = e.map(e => `<button class="${i?.id === e.id ? `on` : ``}" data-act="map-pick" data-arg="${Q(e.id)}">${Q(e.name)}　${Q(e.state)}</button>`).join(``), o = i ? ku(i.id) : null, s = i?.id === `cave-ore` ? `<p>${Q(Bd())}</p>` : ``, c = i?.state === `未開放（後續版本）` ? `<p>${Q(Af(i.id))}</p>` : ``;
        return `<div class="card regionmap"><button class="primary" data-act="field-v45">世界探索 · 34 地區與 6 座室內</button><h3>區域連接</h3><svg viewBox="0 0 380 250" role="img" aria-label="區域連接圖"><rect class="fogwash" x="40" y="118" width="300" height="118" rx="18" />${n}${r}</svg><div class="regionlegend">${a}</div></div>${i && o ? `<div class="card"><h3>${Q(i.name)}</h3><p>狀態：${Q(i.state)}</p><p>${Q(o.thumb)}</p><p>道路：${Q(o.road)}</p><p>${Q(o.level)}</p><p>相連地區：${Q(i.links.map(t => e.find(e => e.id === t)?.name ?? t).join(`、`) || `沒有`)}</p><p>${i.state === `已探索` ? `可以從已探索的路線前往。` : i.state === `未抵達` ? `還沒走到這裡，先沿已探索路線前進。` : `後續版本才會開放。`}</p>${c}${s}<p>從晨露鎮往南可追到田埂路。</p></div>` : ``}<button data-act="map-home">返回所在地</button><button data-act="close">返回</button>`;
    }
    battlePanel() {
        if (!this.battle || !this.save || this.cageShow) return ``;
        if (this.starNote) return `<div class="card"><h3>星級說明</h3>${ad(this.starRank()).map(e => `<p>${Q(e)}</p>`).join(``)}</div><button data-act="star-close">返回</button>`;
        if (this.itemAsk) return this.itemPreview();
        if (this.battleMenu === `items`) return this.battleItems();
        if (this.battleMenu === `party`) return this.switchButtons();
        if (this.battleMenu === `forms`) return bg(this.battle.sides[0].party[this.battle.sides[0].active].mon, this.battle.sides[0].party[this.battle.sides[0].active].usedTransform ? [ `*` ] : [], this.db).map(e => `<button data-act="form" data-arg="${Q(e.id)}">${Q(e.name)}</button>`).join(``) + `<button data-act="battle-main">返回</button>`;
        if (this.battleMenu === `moves`) return this.localMoveButtons() + `<button data-act="battle-main">返回</button>`;
        if (this.battleMenu === `catch`) {
            let e = this.battle.sides[1].party[this.battle.sides[1].active], t = this.db.speciesById.get(e.mon.speciesId)?.catchPref, n = t ? ui(this.db, t.food) : void 0, r = Object.entries(this.save.items).find(([e, t]) => t > 0 && this.db.itemById.get(e)?.effect.catchPower), i = r ? this.db.itemById.get(r[0])?.effect.catchPower ?? 1 : 1, a = Li(e.mon, e.status, i, this.db), o = Ri(e.mon, `food`, 0, this.save.reputationRank ?? 0, this.db, i), s = [ ...a.lines, `聲望溝通預估：`, ...o.lines, ...Gi(), ...this.catchFailNote ];
            return Pu({
                clip: this.save.items.clip ?? 0,
                cage: this.save.items.cage ?? 0,
                food: n ? this.save.items[n] ?? 0 : 0,
                tries: this.battle.bondTries ?? 0,
                bento: this.save.items.bento ?? 0,
                cageChance: a.chance,
                bondChance: o.chance
            }, s.map(e => Q(e)), this.lastCatchTool);
        }
        if (this.battleMenu === `cage`) {
            let e = Object.entries(this.save.items).filter(([e, t]) => t > 0 && this.db.itemById.get(e)?.effect.catchPower), t = `<div class="card catchnote"><p>收服夾 ×${this.save.items.clip ?? 0}　捕獲籠 ×${this.save.items.cage ?? 0}。取消不消耗道具。</p></div>`;
            if (this.catchAsk) {
                let e = this.db.itemById.get(this.catchAsk), n = this.battle.sides[1].party[this.battle.sides[1].active], r = Li(n.mon, n.status, e?.effect.catchPower ?? 1, this.db).lines.map(e => `<p>${Q(e)}</p>`).join(``);
                return t + `<div class="card"><p>要用${Q(e?.name ?? ``)}走近放籠嗎？剩餘 ${this.save.items[this.catchAsk] ?? 0} 個。</p>${r}</div><button class="primary" data-act="cage-ok">確認放籠</button><button data-act="cage-cancel">取消</button>`;
            }
            return t + e.map(([e, t]) => `<button data-act="cage" data-arg="${Q(e)}">${Q(this.db.itemById.get(e)?.name ?? e)} ×${t}</button>`).join(``) + `<button data-act="battle-catch">返回</button>`;
        }
        if (this.battleMenu === `bond`) {
            let e = this.battle.sides[1].party[this.battle.sides[1].active], t = this.db.speciesById.get(e.mon.speciesId)?.catchPref, n = t ? ui(this.db, t.food) : void 0, r = n ? this.save.items[n] ?? 0 : 0, i = t?.clue ?? `牠正觀察著你。`, a = Ri(e.mon, `food`, this.beatHits, this.save.reputationRank ?? 0, this.db).lines.map(e => `<p>${Q(e)}</p>`).join(``);
            return `<div class="card catchnote"><p>${Q(i)}</p><p>食物 ×${r}。取消不消耗道具。</p>${a}</div><button data-act="bond-food">食物</button><button data-act="bond-music">音樂</button><button data-act="battle-catch">返回</button>`;
        }
        if (this.battleMenu === `beat`) return this.rhythmReady ? `<div class="card"><p>對準金色圓環按下。完美與良好會提高成功率。</p></div><button class="primary beat-tap" data-act="bond-beat">合拍</button>` : `<div class="card"><p>先看一拍示範。準備好再開始正式三拍。</p>${Eu().map(e => `<p>${Q(e)}</p>`).join(``)}</div><button class="primary" data-act="bond-ready">準備開始</button><button data-act="battle-catch">取消</button>`;
        if (this.forfeitAsk) return `<div class="card"><p>確定要認輸嗎？認輸將返回城鎮休息</p></div><button class="primary" data-act="forfeit-ok">確認認輸</button><button data-act="forfeit-no">繼續對戰</button>`;
        if (this.showBattleLog) return `<div class="card"><h3>回合摘要</h3>${this.battleLog.map(e => `<p>${Q(e)}</p>`).join(``) || `<p>還沒有回合紀錄</p>`}</div><button data-act="battle-log-close">返回</button>`;
        if (this.curtain?.kind === `evolve`) return `<button class="primary" data-act="evo-keep">讓牠進化</button><button data-act="evo-cancel">取消進化</button>`;
        if (this.curtain?.kind === `level`) return `<button class="primary" data-act="level-ok">繼續</button>`;
        let e = this.battle.sides[0].party[this.battle.sides[0].active], t = Object.entries(this.save.items).filter(([e, t]) => t > 0 && Fu(this.db.itemById.get(e))).length, n = this.battle.sides[0].party.filter((e, t) => t !== this.battle.sides[0].active && e.mon.hp > 0).length, r = {
            wild: this.battle.kind === `wild`,
            moveCount: e.mon.moves.length,
            bagCount: t,
            healthyBench: n
        }, i = (e, t, n, i) => {
            let a = Ru(e, r);
            return `<button class="cmd ${i}" data-act="${t}"${a ? ` disabled` : ``}>◆ ${n}${a ? `<small>${a}</small>` : ``}</button>`;
        }, a = this.battleFocus() === 1 ? `對方` : `我方`, o = [ ...this.battleLog ].reverse().find(e => e.includes(`→`) || e.includes(`取消`) || e.includes(`實扣`)) ?? this.battleLog[this.battleLog.length - 1] ?? `尚未出手`, s = this.lastMoveName ? `我方使用招式：${this.lastMoveName}` : `我方使用招式：尚未出手`, c = this.battle.sides[1].party[this.battle.sides[1].active], l = Fd({
            youSpeed: e.stats.spe,
            foeSpeed: c.stats.spe,
            youPriority: 0,
            foePriority: 0
        }) + `　未選招式，先依速度估計`, u = Qs(e.mon, this.db, this.save.skills).map(e => e.startsWith(`海肺`) ? `<details class="lungfold"><summary>${Q(e)}</summary><p>海肺讓同行夥伴在水中換氣較慢，探索時可以協助潛水。細節不佔戰鬥操作區。</p></details>` : `<p>${Q(e)}</p>`).join(``), d = `<p><button class="statuschip" data-act="status-note" data-arg="you" title="${Q(Ou(e.status))}">◆ 我方${Q(Iu(e.status))}</button><button class="statuschip" data-act="status-note" data-arg="foe" title="${Q(Ou(c.status))}">◆ 對方${Q(Iu(c.status))}</button></p>`, f = this.battle.kind === `wild` ? `<button class="cmd run" data-act="run">◆ 逃跑</button>` : `<button class="cmd run" data-act="forfeit-ask">◆ 認輸</button>`;
        return `<div class="battleshell"><div class="card battlefocus"><p class="battleline">目前行動：${a}</p><p class="battleline">${Q(s)}</p><p class="battleline">${Q(l)}</p><p class="battleline">最近結果：${Q(o)}</p>${d}<button type="button" class="starbtn" data-act="star-note">行動星說明</button><div class="battlepassive">${u}</div></div><div class="cmdgrid">${i(`fight`, `battle-moves`, `技能`, `fight`)}${i(`bag`, `battle-items`, `背包`, `bag`)}${i(`party`, `battle-party`, `換人`, `party`)}${i(`catch`, `battle-catch`, `收服`, `catch`)}${f}</div><button data-act="battle-log">回合摘要</button></div>`;
    }
    localMoveButtons() {
        let e = this.battle?.sides[0].party[this.battle.sides[0].active].mon;
        return e ? e.moves.map((e, t) => {
            let n = this.db.moveById.get(e), r = this.db.typeById.get(n?.type ?? ``)?.name ?? ``, i = this.battle?.sides[1].party[this.battle.sides[1].active], a = i ? this.db.speciesById.get(i.mon.speciesId)?.types ?? [] : [], o = n ? Ia(n.type, a, this.db) : 1, s = !a.length || !n || n.power <= 0 ? {
                icon: `●`,
                text: !n || n.power <= 0 ? `變化招式` : `？`,
                tone: `plain`
            } : Id(o), c = `${s.icon} ${s.text}`, l = n?.category === `special` ? `特殊` : n?.category === `status` ? `變化` : `物理`, u = this.db.typeById.get(n?.type ?? ``)?.color ?? `#3f8f4e`, d = !n || n.power <= 0 ? `威力 —` : `威力 ` + n.power, f = n ? `命中 ` + n.accuracy : `命中 —`;
            return `<button class="movecard${this.lastMoveName && n?.name === this.lastMoveName ? ` focus` : ``} tone-${s.tone}" data-act="move" data-arg="${Q(e)}"><span class="movename"><span class="key">${t + 1}</span>${Q(n?.name ?? e)}<span class="pill" style="background:${Q(u)}">${Q(r)}</span></span><span class="movestat">${Q(r)}・${l}　${d}　${f}　次數不限</span><small>${c}</small></button>`;
        }).join(``) : ``;
    }
    battleItems() {
        let e = this.save;
        if (!e) return ``;
        let t = Object.entries(e.items).filter(([e, t]) => t > 0 && Fu(this.db.itemById.get(e)));
        if (!t.length) return `<div class="battlebag"><div class="battlebaglist"><div class="card"><p>沒有戰鬥可用的道具。鑄造材料不會出現在這裡。</p></div></div><div class="battlebagback"><button data-act="battle-main">返回</button></div></div>`;
        let n = this.battle?.kind !== `wild`;
        return `<div class="battlebag"><div class="battlebaglist"><div class="card"><p>只列出戰鬥可用道具，鑄造材料不會出現。</p></div>` + t.map(([e, t]) => {
            let r = !!this.db.itemById.get(e)?.effect.catchPower;
            return n && r ? `<button class="battleitem" data-act="bitem" data-arg="${Q(e)}" disabled> ${ps(e)}<span>${Q(this.db.itemById.get(e)?.name ?? e)} ×${t}</span><small>人物對戰不能收服</small></button>` : `<button class="battleitem" data-act="bitem" data-arg="${Q(e)}">${ps(e)}<span>${Q(this.db.itemById.get(e)?.name ?? e)} ×${t}</span></button>`;
        }).join(``) + `</div><div class="battlebagback"><button data-act="battle-main">返回</button></div></div>`;
    }
    itemPreview() {
        let e = this.db.itemById.get(this.itemAsk), t = this.battle?.sides[0].party[this.battle.sides[0].active];
        return !e || !t ? `<button data-act="item-no">取消</button>` : `<div class="card">${nd(e, t.mon.hp, t.stats.hp).map(e => `<p>${Q(e)}</p>`).join(``)}</div><button class="primary" data-act="item-yes">確認使用</button><button data-act="item-no">取消</button>`;
    }
    starRank() {
        let e = this.battle?.sides[0].party[this.battle.sides[0].active];
        return this.db.speciesById.get(e?.mon.speciesId ?? 1)?.stage ?? 1;
    }
    switchButtons() {
        let e = this.battle ? this.battle.sides[0].party : [], t = this.battle?.sides[0].active ?? 0, n = e[t], r = this.battle?.sides[1].party[this.battle.sides[1].active], i = n && r ? Fd({
            youSpeed: n.stats.spe,
            foeSpeed: r.stats.spe,
            youPriority: 0,
            foePriority: 0
        }) + `　未選招式，先依速度估計` : ``, a = [ ...this.battleLog ].reverse().find(e => e.includes(`→`) || e.includes(`取消`) || e.includes(`實扣`)) ?? this.battleLog[this.battleLog.length - 1] ?? `尚未出手`, o = n ? Qs(n.mon, this.db, this.save?.skills ?? []).filter(e => e.startsWith(`海肺`)).map(e => `<details class="lungfold"><summary>${Q(e)}</summary><p>海肺讓同行夥伴在水中換氣較慢，探索時可以協助潛水。細節不佔戰鬥操作區。</p></details>`).join(``) : ``;
        return `<div class="card battlefocus"><p class="battleline">${Q(i)}</p><p class="battleline">最近結果：${Q(a)}</p>${o}</div>` + e.map((e, n) => {
            let r = this.db.speciesById.get(e.mon.speciesId)?.types.map(e => this.db.typeById.get(e)?.name ?? ``).filter(Boolean).join(`、`) ?? ``;
            return `<button class="switchrow" data-act="switch" data-arg="${n}"${e.mon.hp <= 0 ? ` disabled` : ``}>${Lu({
                name: B(e.mon, this.db),
                typeName: r,
                hp: e.mon.hp,
                max: e.stats.hp,
                level: e.mon.level,
                status: e.status,
                active: n === t
            })}</button>`;
        }).join(``) + (this.needPlayerSwitch ? `` : `<button data-act="battle-main">返回</button>`);
    }
    onlinePanel() {
        let e = this.remote;
        return e ? e.phase === `lobby` ? `<div class="card"><h3>房間 ${Q(e.code)}</h3><p>${e.youReady ? `你已準備` : `還沒準備`}　${e.foeName ? Q(e.foeName) : `等待對手`}</p><p>${e.banned.length ? `禁止 ` + e.banned.map(Q).join(`、`) : ``}</p></div><button class="primary" data-act="ready">準備</button><button data-act="hangup">離開</button>` : e.phase === `end` ? `<div class="card"><p>${e.winner === `you` ? `你贏了` : `這場結束了`}</p></div><button data-act="hangup">回到地圖</button>` : e.mustSwitch && e.you ? e.you.members.map((e, t) => `<button data-act="rswitch" data-arg="${t}">${Q(e.name)} ${e.hp}</button>`).join(``) : this.battleMenu === `moves` ? this.remoteMoveButtons() + `<button data-act="battle-main">返回</button>` : this.battleMenu === `items` ? e.items.map(e => `<button class="battleitem" data-act="ritem" data-arg="${Q(e.id)}">${ps(e.id)}<span>${Q(e.name)} ×${e.count}</span></button>`).join(``) + `<button data-act="battle-main">返回</button>` : this.battleMenu === `forms` ? e.transforms.filter(e => e.ok).map(e => `<button data-act="rform" data-arg="${Q(e.id)}">${Q(e.name)}</button>`).join(``) + `<button data-act="battle-main">返回</button>` : this.battleMenu === `party` && e.you ? e.you.members.map((e, t) => `<button data-act="rswitch" data-arg="${t}">${Q(e.name)} ${e.hp}</button>`).join(``) + `<button data-act="battle-main">返回</button>` : `<div class="cmdgrid"><button class="cmd fight" data-act="battle-moves">◆ 技能</button><button class="cmd bag" data-act="battle-items">◆ 背包</button><button class="cmd party" data-act="battle-party">◆ 換人</button><button class="cmd catch" data-act="battle-catch" disabled>◆ 收服<small>連線對戰不能收服</small></button><button class="cmd run" data-act="rforfeit">◆ 認輸</button></div>` : `<button class="primary" data-act="host">開房間</button><input id="code" maxlength="4" placeholder="房間代碼" /><button data-act="join">加入</button>${this.db.tiers.map(e => `<label class="card"><input name="ban" type="checkbox" value="${Q(e.id)}" /> 禁止 ${Q(e.name)}</label>`).join(``)}<button data-act="close">返回</button>`;
    }
    remoteMoveButtons() {
        let e = this.remote?.foe?.members[this.remote.foe.active], t = e ? this.db.speciesById.get(e.speciesId)?.types ?? [] : [];
        return (this.remote?.moves ?? []).map((e, n) => {
            let r = this.db.moveById.get(e.id), i = r ? Ia(r.type, t, this.db) : 1, a = !r || r.power <= 0 ? `變化招式` : i > 1.05 ? `效果絕佳` : i < .95 && i > 0 ? `效果不佳` : i === 0 ? `沒有效果` : `普通`, o = this.db.typeById.get(r?.type ?? ``)?.color ?? `#3f8f4e`, s = e.power > 0 ? `威力 ` + e.power : `威力 —`;
            return `<button class="movecard" data-act="rmove" data-arg="${Q(e.id)}"><span><span class="key">${n + 1}</span><strong>${Q(e.name)}</strong><span class="pill" style="background:${Q(o)}">${Q(e.typeName)}</span></span><small>${s}　${a}</small></button>`;
        }).join(``);
    }
    onlinePlanPanel() { const live=liveCard(); if(live)return live;
        return `<div class="card"><p>連線是大家一起走的世界。同一張地圖上的人互相看得到。</p><p>對戰、收服和沒公開的劇情由伺服器計算。單人進度留在這台電腦，兩邊不混在一起。</p></div><input id="name" maxlength="12" placeholder="你的名字" /><button class="primary" data-act="guest">以訪客進入</button><button data-act="title">返回</button>`;
    }
    netPanel() {
        let e = this.chat.slice(-8).map(e => `${Q(e.from)}：${Q(e.text)}`).join(`\n`), t = this.nearNames.length ? this.nearNames.map(Q).join(`、`) : `附近沒有別人`, n = this.hidden > 0 ? `<p>更遠處還有 ${this.hidden} 人，位置不會傳過來。</p>` : ``, r = this.challenge ? `<div class="card"><p>${Q(this.challenge.fromName)} 想和你對戰</p></div><button class="primary" data-act="accept">答應</button><button data-act="decline">拒絕</button>` : ``;
        return [ `<div class="card"><p id="near">附近：${t}</p>${n}${this.queueText ? `<p id="queue">${Q(this.queueText)}</p>` : `<p id="queue"></p>`}<pre id="chatlog">${e}</pre></div>`, `<input id="chat" maxlength="80" placeholder="輸入訊息，按確認鍵送出" />`, `<button data-act="chat-zone">傳給這個地區</button>`, `<button data-act="chat-world">傳給所有人</button>`, `<button data-act="challenge-near">向附近的人挑戰</button>`, `<button data-act="queue-join">隨機對戰</button>`, `<button data-act="queue-leave">離開排隊</button>`, `<button data-act="room-open">開私人房間</button>`, `<input id="code" maxlength="4" placeholder="房間代碼" />`, `<button data-act="join">加入私人房間</button>`, `<button data-act="friends">朋友名單</button>`, r, `<button data-act="leave-net">離開連線</button>` ].join(``);
    }
    syncVolumeSlider(e) {
        let t = e.dataset.vol;
        if (!t || !we.includes(t)) return;
        let n = Bt(t, Number(e.value));
        e.value = String(n);
        let r = e.closest(`.audiorow`)?.querySelector(`[data-vol-label]`) ?? e.closest(`label`)?.querySelector(`[data-vol-label]`);
        r && (r.textContent = n + `%`);
    }
    canSaveToTitle46() {
        return !!this.save && !this.v44Browsing && !this.zoneNet && !this.battle &&
            !['title','single','online-plan','networld','online'].includes(this.mode);
    }
    saveToTitle46() {
        const fail = text => {
            this.saveFault = text;
            this.notice = text;
            this.noticeMs = 4200;
            if (!this.exploring45) this.render();
            return false;
        };
        if(this.overlay47&&!this.overlay47.checkpoint())return fail('探索位置未能寫入，旅程仍保留在此頁。');
        if (!this.canSaveToTitle46() || String(this.save.slot) !== String(this.slot)) {
            return fail('此處沒有可安全寫入的單人旅程。請回到原畫面確認存檔欄位。');
        }
        const slot = this.slot, main = T_(slot), seq = D_(slot);
        const stale = '另一個分頁已寫入較新的進度，未覆蓋存檔。請先確認另一個分頁。';
        const before = new Map(), staged = new Map(), written = [];
        let store, candidate;
        try {
            store = localStorage;
            for (const key of [main, seq, E_(slot), O_(slot)]) before.set(key, store.getItem(key));
            // Use the existing writer and migration rules on a copy. Its sequence
            // must not advance in memory until all real writes are verified.
            candidate = JSON.parse(JSON.stringify(this.save));
            candidate.dir = this.dir;
            const result = z_(candidate, {
                getItem:key => staged.has(key) ? staged.get(key) : before.get(key),
                setItem:(key,value) => staged.set(key, String(value))
            });
            if (!result.ok) return fail(result.reason === 'stale' ? stale : '無法驗證目前進度。請稍後重試。');
            for (const [key,value] of before) if (store.getItem(key) !== value) return fail(stale);
            for (const [key,value] of staged) {
                if (!before.has(key)) throw Error('Unexpected save key');
                store.setItem(key,value);
                written.push(key);
            }
            const actual = I_(store.getItem(main),slot);
            if (actual?.saveSeq !== result.seq || actual.savedAt !== candidate.savedAt ||
                actual.party.length !== candidate.party.length || R_(slot,store) !== result.seq ||
                [...staged].some(([k,v]) => store.getItem(k) !== v)) throw Error('Readback failed');
        } catch {
            // Restore only our own partial writes. Never undo another tab's data.
            for (const key of written.reverse()) {
                try {
                    if (store.getItem(key) !== staged.get(key)) continue;
                    const old = before.get(key);
                    if (old == null) store.removeItem(key);
                    else store.setItem(key,old);
                } catch {}
            }
            return fail('無法確認存檔成功，仍留在原畫面。請確認瀏覽器允許儲存並有可用空間，再按一次重試。');
        }
        Object.assign(this.save,{dir:candidate.dir,saveSeq:candidate.saveSeq,savedAt:candidate.savedAt,formatVersion:candidate.formatVersion});
        this.v44Browsing = true;
        this.worldWanted = false;
        this.clearTravelPose();
        this.moveInput.releaseLock();
        this.lines = [];
        this.after = null;
        this.rebind = null;
        this.keyNote = this.talkNpc = this.saveFault = this.notice = '';
        this.noticeMs = 0;
        this.newAsk = false;
        this.mode = 'title';
        if (!this.exploring45) {
            this.render();
            this.draw();
        }
        return true;
    }
    settingsPanel() {
        let e = {
            master: `總音量`,
            bgm: `背景音樂`,
            step: `腳步聲`,
            cry: `萌伴叫聲`,
            battle: `戰鬥與技能音效`,
            ui: `介面與對話音效`
        }, t = vt(), n = `<section class="setcard"><h3>一鍵靜音</h3><button data-act="mute-all">${Nt() ? `取消靜音` : `一鍵靜音`}</button></section>`, r = `<section class="setcard"><h3>聲音</h3>${we.map(n => {
            let r = t[n];
            return `<div class="audiorow"><strong>${e[n]}</strong><button data-act="audio-toggle" data-arg="${n}">${r.on ? `開` : `關`}</button><input type="range" min="0" max="100" value="${r.vol}" data-vol="${n}"><span data-vol-label="${n}">${r.vol}%</span><button data-act="audio-preview" data-arg="${n}">試聽</button></div>`;
        }).join(``)}<button data-act="audio-reset">恢復預設音量</button></section>`, i = (e, t) => `<button class="${this.pace === e ? `on` : ``}" data-act="pace" data-arg="${e}">${t}</button>`, a = `<section class="setcard"><h3>戰鬥演出</h3><div class="pacerow">${i(`normal`, `正常`)}${i(`fast`, `兩倍速`)}${i(`skip`, `跳過動畫`)}</div></section>`, o = (e, t) => `<button class="${this.fxMode === e ? `on` : ``}" data-act="fx" data-arg="${e}">${t}</button>`, s = `<section class="setcard"><h3>畫面特效</h3><h3>特效強度</h3><div class="fxrow">${o(qd, `完整`)}${o(Jd, `精簡`)}</div></section>`, c = tg.map(e => {
            let t = this.rebind === e.id;
            return `<div class="keyrow"><span>${e.label}</span><button class="keycap${t ? ` on` : ``}" data-act="rebind" data-arg="${e.id}">${t ? `請按新按鍵…` : Q(Y(e.id, this.binds))}</button></div>`;
        }).join(``), l = this.rebind ? `<p class="keyhint">按下想綁定的鍵，或再點一次取消</p>` : this.keyNote ? `<p class="keyhint">${Q(this.keyNote)}</p>` : ``, u = e => `<button class="${this.tapMode === e ? `on` : ``}" data-act="tap-mode" data-arg="${e}">${Oa(e)}</button>`, d = `<section class="setcard"><h3>短按移動</h3><div class="pacerow">${u(`turn`)}${u(`step`)}</div><p>${Q(ka(this.tapMode))}</p></section>`, f = `<section class="setcard"><h3>按鍵設定</h3>${l}<div class="keygrid">${c}</div><h3>鍵位說明</h3><div class="keyhelp">${tg.map(e => `<div><span>${Q(e.label)}</span><strong>${Q(Y(e.id, this.binds))}</strong></div>`).join(``)}</div><button data-act="keys-reset">恢復預設按鍵</button></section>`, p = e => `<button class="${this.textSpeed === e ? `on` : ``}" data-act="text-speed" data-arg="${e}">${e}</button>`, m = e => `<button class="${this.quality === e ? `on` : ``}" data-act="quality" data-arg="${e}">${e}</button>`, h = `<section class="setcard"><h3>文字速度</h3><div class="pacerow">${p(`慢`)}${p(`中`)}${p(`快`)}</div><h3>畫質</h3><div class="pacerow">${m(`標準`)}${m(`高`)}</div><h3>震動</h3><button data-act="shake">${this.shakeOn ? `開` : `關`}</button></section>`, g = `<section class="setcard"><h3>版本資訊</h3><p>${ic}</p>${ac.map(e => `<p>${Q(e)}</p>`).join(``)}<button data-act="copy-debug">問題回報入口：複製除錯摘要</button>${this.reportNote ? `<p>${Q(this.reportNote)}</p>` : ``}</section>`;
        const travel = this.canSaveToTitle46() ? `<section class="setcard"><h3>單人旅程</h3><button class="primary" data-act="save-title-46">存檔並回到主選單</button>${this.saveFault ? `<p role="alert">${Q(this.saveFault)}</p>` : `<p>將目前進度存到這個瀏覽器。下次可從「單人遊玩」繼續。</p>`}</section>` : '';
        return travel + n + r + a + s + h + d + f + g + `<button data-act="fullscreen">全螢幕</button>`;
    }
    heroEditor(e) {
        return studio50.editor(this,e);
    }
    paintHeroPreview() {
        if(this.mode==="hero"||this.mode==="name") studio50.paint(this);
    }
    runAct(e, t = ``) {
        this.onAct(e, t);
    }
    startSolo47(fresh=false){
        if(!this.save||this.exploring45||this.battle||this.mode==='networld')return;
        this.freshPending47=false;
        this.v44Browsing=false;
        if(this.save.pendingOverflow){this.soloAfterDelivery47=true;this.openCourier();return}
        this.mode='world';
        this.lines=[];this.after=null;this.talkNpc='';
        this.render();
        return this.openWorld45(fresh?'W01':undefined,null,true,fresh);
    }
    async openWorld45(initialMap,peer=null,solo=false,welcome47=false){
        if(this.exploring45||this.overlay47||this.battle||this.mode==='networld')return;
        const game=this,stage=game.ui.stage,previous=stage.inert;
        game.clearAllMovementInput();
        game.exploring45=true;
        stage.inert=true;
        const story=!peer&&game.canSaveToTitle46();
        const close=(toTitle=false)=>{
          if(!game.exploring45)return;
          if(toTitle){
            game.v44Browsing=true;game.mode='title';game.newAsk=false;game.worldWanted=false;
            const url=new URL(location.href);url.searchParams.delete('world');url.searchParams.delete('mode');
            try{history.replaceState(null,'',url)}catch{}
          }
          stage.inert=previous;game.exploring45=false;game.clearAllMovementInput();
          game.lastTs=0;game.render();game.draw();
        };
        try{
          const {openField}=await import('../v45/field.mjs');
          const onTownNpc=!peer&&game.mode!=='single'&&game.mode!=='title'&&game.save&&game.region?.id==='bay-town' ? id=>{
             if(!['smith','nanny','shopkeep'].includes(id))return;
             const person=game.region.npcs.find(n=>n.id===id);
             if(person)game.talk(person)
          }:undefined;
          const mins=new URLSearchParams(location.search).get('time');
          const previewMinute=/^(?:[01]\d|2[0-3]):[0-5]\d$/.test(mins||'')?Number(mins.slice(0,2))*60+Number(mins.slice(3)):null;
          const guest=solo&&!game.save?{save:{party:[{speciesId:'003'}],playerAppearance:{gender:'girl',outfit:'traveler'}}}:game;
          await openField({game:guest,slot:game.slot,solo,peer,welcome47,story47:id=>be(id),beforeTitle:story?()=>game.saveToTitle46():undefined,previewMinute,close,initialMap,onTownNpc,frameForDir:guest!==game?undefined:dir=>Wl(Lc(game.save?.playerAppearance),jl[dir]??0,0)});
        }catch(error){
          peer?.close();document.getElementById('bt-field45')?.remove();close(!!solo);
          console.error(error);alert('暫時無法開啟世界地圖，請稍後再試。');
        }
    }
    onAct(e, t) {
        if(this.exploring45)return;
        if(e==='claim-companion52')return claimDialog006(this,{make:To,room:br,all:xr,lead:Io,key:T_,read:I_,write:z_});
        if(e==='edit-existing51'&&this.mode==='single'&&this.save){
            this.editOnArrival51=true;
            return this.onAct('continue');
        }
        if(e==='single'&&this.mode==='name'){
            if(this.previous51){Object.assign(this,this.previous51);this.previous51=null}
            this.v44Browsing=true;
        }
        if((e==='hero-apply'||e==='name-ok')&&this.ui?.panel?.querySelector?.('#atelier50 .a50-save:disabled'))return;
        if(e==='save-title-46'&&this.mode==='settings')return this.saveToTitle46();
        if(this.overlay47&&(e==='map'||e==='field-v45')){this.mode='world';this.overlay47.atlas();return}
        if(e==='switch524' && this.mode==='single'){
            chooseF3(!isF3());
            this.render();
            this.ui.panel.querySelector('[data-act=switch524]')?.focus({preventScroll:true});
            return;
        }
        if(e==='trial006'&&this.mode==='title')return location.assign('./ride.html');
        if(e==='field-v45')return this.openWorld45();
        if(e==='solo46')return this.save?this.onAct('continue'):this.onAct('single');
        if(e==='duo46')return import('../v46/link.mjs').then(({lobby})=>lobby(peer=>this.openWorld45('W01',peer))).catch(()=>alert('無法讀取同行功能，請重新整理。'));
        if (e === "art45-tab") return C45.changeTab(this,t);
        if(e==="phone"||e==="v44-address")pn("open"); if(handleV44(this,e,t))return;
        if(e==="npc-wait-v44")return N44.waitForNpc(this); if(e==="close")this.closedV44=null;
        if (this.clearAllMovementInput(), Zt(), e === `settle-more`) this.settleCard && (this.settleCard.open = !this.settleCard.open), 
        this.render(); else if (e === `settle-ok`) this.settleCard = null, this.render(); else {
            if (e === `next`) return this.advance();
            if (e === `single`) this.mode = `single`, this.render(); else if (e === `online-plan`) this.mode = `online-plan`, 
            this.render(); else if (e === `title`) this.mode = `title`, this.render(); else if (e === `settings`) this.rebind = null, 
            this.mode = `settings`, this.render(); else if (e === `rebind`) this.rebind = this.rebind === t ? null : t, 
            this.keyNote = ``, this.render(); else if (e === `keys-reset`) this.binds = eg(), 
            Qh(localStorage, this.binds), this.rebind = null, this.keyNote = `已恢復預設按鍵`, this.render(); else if (e === `hero`) this.save && (this.heroLook = Rc(Lc(this.save.playerAppearance)), 
            this.heroNick = S1(this.save.playerNickname || this.save.playerName)), this.mode = `hero`, this.heroDir="down",this.heroWalk=false,
            this.render(); else if (e === `hero-set`) {
                let [e, n] = t.split(`|`);
                this.heroLook = Lc({
                    ...this.heroLook,
                    [e]: n
                }), this.render();
            } else if (e === `hero-dye`) {
                let [e, n] = t.split(`|`);
                this.heroLook = Lc({
                    ...this.heroLook,
                    [e]: n
                }), this.render();
            } else if (e === `hero-turn`) {
                let e = [ `down`, `left`, `up`, `right` ], n = e.indexOf(this.heroDir);
                this.heroDir = e[(n + (t === `left` ? 3 : 1)) % 4], this.render();
            } else if (e === `hero-walk`) this.heroWalk = !this.heroWalk, this.render(); else if (e === `hero-random`) this.heroLook = Bc(), 
            this.render(); else if (e === `hero-apply` && this.save) {
                let e = this.ui.panel.querySelector(`#hero-name`), t = Fc(e instanceof HTMLInputElement ? e.value : this.heroNick);
                const before={playerNickname:this.save.playerNickname,playerName:this.save.playerName,playerAppearance:this.save.playerAppearance};
                this.heroNick=t;
                Object.assign(this.save,{playerNickname:t,playerName:t,playerAppearance:Rc(this.heroLook)});
                this.persist();
                if(this.saveFault||this.v44Browsing){
                    Object.assign(this.save,before);
                    const msg=this.ui.panel.querySelector('.a50-note');
                    if(msg)msg.textContent=this.saveFault||'請先繼續原旅程再套用外觀。';
                    return;
                }
                const savedLook=studio50.commitLook(this);
                this.notice=savedLook?'外觀已套用':'外觀只在本次遊戲生效';this.noticeMs=1800;this.onAct('close');
            } else if (e === `bag-select`) this.bagSel = t, this.render(); else if (e === `party-select`) this.partySel = t, 
            this.render(); else if (e === `fullscreen`) document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen?.(); else if (e === `hot`) this.useHot(t); else if (e === `new`) {
                if (this.save) {
                    this.newAsk = !0, this.render();
                    return;
                }
                this.beginNewJourney();
            } else if (e === `new-ok`) this.newAsk = !1, this.beginNewJourney(); else if (e === `new-no`) this.newAsk = !1, 
            this.render(); else if (e === `battle-mute`) It(), this.render(); else if (e === `type-review`) this.say([ this.typeLesson || `屬性克制：效果絕佳時傷害提高，效果不佳時傷害降低。可換剋制屬性或改用有效招式。` ]); else if (e === `guide-replay`) this.save && (this.save.tutorialSkip = !1), 
            this.trackFold = !1, this.mode = `guide`, this.render(); else if (e === `track-fold`) this.trackSeen = !0, 
            Ja(), this.trackFold = !this.trackFold, Ka(this.trackFold), this.render(); else if (e === `tap-mode`) this.tapMode = t === `step` ? `step` : `turn`, 
            ja(this.tapMode), this.render(); else if (e === `guide-open`) this.guideOffer = !1, 
            this.guidePage = ``, this.mode = `guide`, this.render(); else if (e === `guide-skip`) this.guideOffer = !1, 
            this.mode = `world`, this.restoreWorldFocus(), this.render(); else if (e === `train-nav` && this.save) {
                let e = Ba(this.save);
                this.enter(e.map, e.x, e.y);
            } else if (e === `track-skip` && this.save) this.save.tutorialSkip = !0, this.persist(), 
            this.render(); else if (e === `continue` && this.save) this.v44Browsing = false, this.save.riding = !1, 
            this.worldWanted = !0, this.revealWhenReady(() => {
                this.startSolo47(false);
            }); else if (e === `name-ok`) {
                let e = this.ui.panel.querySelector(`#name`);
                this.confirmName(e instanceof HTMLInputElement ? e.value : this.heroNick);
            } else if (e === `skip-open`) this.lines = [], this.after = null, this.mode = `pick`, 
            this.render(); else if (e === `quiz`) this.answers[this.quizAt] = Number(t), this.quizAt++, 
            this.quizAt >= this.db.quiz.questions.length && (this.mode = `pick`, this.repick = !1), 
            this.render(); else if (e === `pick`) {
                if (this.pickLock) return;
                this.pickLock = !0, this.choose(Number(t)).finally(() => {
                    this.pickLock = !1;
                });
            } else if (e === `menu`) this.mode = `menu`, this.render(); else if (e === `close`) {
                if (this.rememberDexScroll(), this.courierSave()?.pendingOverflow) {
                    this.openCourier();
                    return;
                }
                this.mode = this.battle ? `battle` : this.zoneNet ? `networld` : `world`, this.battleMenu = `main`, 
                this.bagPick = ``, this.guidePage = ``, this.talkNpc = ``, this.nurseryVisit = !1, 
                this.phoneCall = null, this.phoneChat = ``, this.phoneDraft = ``, this.phoneFee = !1, 
                this.render();
            } else if (e === `guide-topic`) this.guidePage = t, this.render(); else if (e === `guide-all`) this.guidePage = `all`, 
            this.render(); else if (e === `guide-menu`) this.guidePage = ``, this.render(); else if (e === `npc-heal`) this.heal(), 
            this.talkHealed = !0, pn(`open`), this.noteSystem(`育幼師替全隊恢復了體力`), this.persist(), 
            this.render(); else if (e === `npc-forge`) this.mode = `forge`, this.render(); else if (e === `npc-shop`) this.shopId = `general`, 
            this.mode = `shop`, this.render(); else if (e === `npc-daycare`) this.nurseryVisit = !0, 
            this.mode = `daycare`, this.render(); else if (e === `phone`) this.openPhone(); else if (e === `phone-tab`) (t === `玩家好友` || t === `村鎮人物` || t === `公會`) && (this.phoneTab = t), 
            this.phoneChat = ``, this.phoneFee = !1, this.phoneCall = null, this.render(); else if (e === `phone-msg` || e === `phone-to-msg`) {
                if (!ro(t)) return;
                this.phoneChat = t, this.phoneCall = null, this.phoneFee = !1, this.phoneDraft = ``, 
                this.render(), requestAnimationFrame(() => {
                    let e = this.ui.panel.querySelector(`#phone-text`);
                    e instanceof HTMLInputElement && e.focus();
                });
            } else if (e === `phone-back`) this.phoneChat = ``, this.phoneDraft = ``, this.render(); else if (e === `phone-send`) this.sendPhoneDraft(); else if (e === `phone-call`) {
                let e = ro(t);
                if (!e) return;
                this.phoneChat = ``, this.phoneFee = !1, this.phoneCall = {
                    contactId: e.id,
                    phase: io(e) ? `撥號中` : `離線無法接通`,
                    dialAt: this.timeMs,
                    startedAt: this.timeMs,
                    muted: !1,
                    speaker: !1
                }, this.render();
            } else if (e === `phone-hang`) this.phoneCall = null, this.render(); else if (e === `phone-mute` && this.phoneCall) this.phoneCall.muted = !this.phoneCall.muted, 
            this.render(); else if (e === `phone-speaker` && this.phoneCall) this.phoneCall.speaker = !this.phoneCall.speaker, 
            this.render(); else if (e === `phone-fee`) this.phoneFee = !0, this.phoneCall = null, 
            this.render(); else if (e === `phone-fee-back`) this.phoneFee = !1, this.render(); else if (e === `courier-pick`) this.courierPick = t, 
            this.render(); else if (e === `courier-pay`) this.payCourierNow(); else if (e === `courier-release`) this.courierAskRelease = !0, 
            this.render(); else if (e === `courier-release-no`) this.courierAskRelease = !1, 
            this.render(); else if (e === `courier-release-ok`) this.releaseCourierNow(); else if (e === `chat-tab`) this.chatTab = t === `world` || t === `zone` || t === `system` ? t : `all`, 
            this.paintChat(); else if (e === `chat-fold`) this.chatOpen = !this.chatOpen, fu(this.chatOpen), 
            this.paintChat(); else if (e === `challenge-yes`) {
                let e = this.db.trainerById.get(this.challengeAsk);
                this.challengeAsk = ``, e && this.startTrainer(e.party);
            } else if (e === `challenge-no`) {
                let e = this.challengeAsk === `g9`;
                this.challengeAsk = ``, this.trainerId = ``, this.say([ e ? `先去準備。隊伍恢復、等級足夠之後，再來接受試煉。` : `那就稍後再來。` ]);
            } else if (e === `mine-yes`) {
                let e = this.mineExit;
                this.mineAsk = !1, this.mineExit = null, e ? this.enter(e.map, e.x, e.y) : this.render();
            } else if (e === `mine-no`) this.mineAsk = !1, this.mineExit = null, this.say([ `先回去準備。等級足夠、補品帶齊之後，再進礦洞。` ]); else if (e === `item-yes`) {
                let e = this.itemAsk;
                if (this.itemAsk = ``, e) return this.localAct({
                    kind: `item`,
                    itemId: e
                });
                this.render();
            } else if (e === `item-no`) this.itemAsk = ``, this.battleMenu = `items`, this.render(); else if (e === `star-close`) this.starNote = ``, 
            this.render(); else if (e === `star-note`) this.starNote = `星級`, this.render(); else if (e === `ending-copy` && this.save) {
                let e = l1(this.save, this.db), t = () => this.say([ `成果文字已複製。` ]), n = () => this.say([ `請手動選取成果文字。` ]);
                navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(t, n) : n();
            } else if (e === `ending-feedback`) this.say([ `意見可以先寫在成果文字下方。這裡不會假裝已經送出。` ]); else if (e === `ending-continue` && this.save) this.save.flags.includes(`chapter1_ending_closed`) || this.save.flags.push(`chapter1_ending_closed`), 
            this.save.flags.includes(`chapter1_reported`) || this.save.flags.push(`chapter1_reported`), 
            this.mode = `world`, this.persist(), this.render(); else if (e === `chat-speak`) this.chatSpeak = this.chatSpeak === `world` ? `zone` : `world`, 
            this.paintChat(); else if (e === `chat-send`) this.sendLocalChat(); else if (e === `map` && (this.mapPick = this.save?.map ?? ``), 
            e === `party` || e === `bag` || e === `dex` || e === `quests` || e === `skills` || e === `map` || e === `ride-page` || e === `online` || e === `settings` || e === `phone`) {
                if (e === `ride-page`) {
                    this.mode = `ride`, this.render();
                    return;
                }
                e === `party` && this.save?.flags.includes(`caught_wild`) && (W_(this.save, `viewed_party`), 
                this.persist()), this.mode = e === `party` ? `party` : e, e === `online` && (this.remote = null), 
                e === `party` && (this.partySel = this.save?.party[this.save.follower]?.uid ?? this.save?.party[0]?.uid ?? ``), 
                e === `bag` && this.ensureBagSel(), e === `dex` && (this.dexDetailOpen = !1), this.render();
            } else if (e === `save`) this.mode = `save`, this.lines = [], this.render(); else if (e === `save-quick`) {
                if (this.timeMs < this.saveLockUntil) return;
                this.saveLockUntil=this.timeMs+400;
                if(this.overlay47&&!this.overlay47.checkpoint()){
                    this.notice='探索位置未能寫入，請先確認儲存空間與其他分頁。';
                }else{
                    this.persist();this.notice=this.saveFault||'已快速寫入目前進度';
                }
                this.noticeMs=2500;this.render();
            } else if (e === `bag-tab`) this.bagTab = ys.includes(t) ? t : `全部`, this.render(); else if (e === `bag-sort`) this.bagSort = t === `數量` ? `數量` : `名稱`, 
            this.render(); else if (e === `bag-pin`) this.bagPins = this.bagPins.includes(t) ? this.bagPins.filter(e => e !== t) : [ ...this.bagPins, t ], 
            ws(this.bagPins), this.render(); else if (e === `mat-source`) this.forgeSource = t, 
            this.render(); else if (e === `mat-source-close`) this.forgeSource = ``, this.render(); else if (e === `quest-track`) {
                if (this.save && Z(this.save, t) === `已完成`) {
                    this.questTrack = ``, this.notice = `這項委託已經完成，不再追蹤`, this.noticeMs = 1800, this.render();
                    return;
                }
                this.questTrack = t, this.notice = `已追蹤這項委託`, this.noticeMs = 1800, this.render();
            } else if (e === `map-home`) this.mapPick = this.save?.map ?? ``, this.render(); else if (e === `map-pick`) this.mapPick = t, 
            this.render(); else if (e === `text-speed`) this.textSpeed = t === `慢` || t === `快` ? t : `中`, 
            cc(this.textSpeed), this.render(); else if (e === `quality`) this.quality = t === `標準` ? `標準` : `高`, 
            uc(this.quality), this.render(); else if (e === `shake`) this.shakeOn = !this.shakeOn, 
            fc(this.shakeOn), this.render(); else if (e === `copy-debug`) {
                let e = this.debugText(), t = () => {
                    this.reportNote = `已複製除錯摘要，可貼到回報處。`, this.render();
                }, n = () => {
                    this.reportNote = `無法自動複製，請手動記下除錯摘要。`, this.render();
                };
                navigator.clipboard?.writeText ? navigator.clipboard.writeText(e).then(t, n) : n();
            } else if (e === `ride`) this.toggleRide(); else if (e === `partner-skill` && mf.includes(t)) this.usePartnerSkill(t); else if (e === `skill-close`) this.skillAsk = !1, 
            this.render(); else if (e === `skill-skip` && this.skillMotion) this.finishSkillMotion(!0); else if (e === `mate-pet`) this.mateAsk = ``, 
            this.petFollower(); else if (e === `mate-feed`) this.mateAsk = `feed`, this.render(); else if (e === `mate-feed-no`) this.mateAsk = `menu`, 
            this.render(); else if (e === `mate-feed-ok`) this.confirmFeed(); else if (e === `mate-journey`) this.mateAsk = `journey`, 
            this.render(); else if (e === `mate-close`) this.mateAsk = ``, this.render(); else if (e === `scout-close`) this.scoutRows = null, 
            this.render(); else if (e === `solo-chat`) this.soloChat = !this.soloChat, this.chatOpen = this.soloChat, 
            fu(this.chatOpen), this.render(); else if (e === `catch-name`) this.finishCatchName(!1); else if (e === `catch-skip`) this.finishCatchName(!0); else if (e === `mon`) {
                if (this.bagPick) {
                    this.useOn(this.bagPick, t);
                    return;
                }
                this.summaryUid = t, this.mode = `summary`, this.render();
            } else if (e === `lead`) this.setFollower(t); else if (e === `store`) this.storeMon(t); else if (e === `unbox`) this.unbox(t); else if (e === `item`) this.bagPick = t, 
            this.mode = `party`, this.say([ `要給誰？` ]); else if (e === `shop-qty` && this.save) {
                let [e, n] = t.split(`|`), r = this.db.shopById.get(this.shopId)?.items.find(t => t.id === e);
                if (!r) return;
                let i = Is(this.save.shells, r.price), a = Ls(this.shopQty[e] ?? 1, i);
                n === `max` ? this.shopQty[e] = i : n === `x5` ? this.shopQty[e] = Ls(5, i) : this.shopQty[e] = Ls(a + Number(n), i), 
                this.render();
            } else if (e === `buy` && this.save) {
                let e = this.db.shopById.get(this.shopId)?.items.find(e => e.id === t), n = e ? Is(this.save.shells, e.price) : 0, r = Ls(this.shopQty[t] ?? 1, n), i = Es(this.save, this.shopId, t, this.db, r);
                i.ok && (pn(`open`), this.noteSystem(i.text), this.showItemGain(t, i.text)), this.say([ i.text ]), 
                this.persist();
            } else if (e === `craft` && this.save) {
                let e = this.db.recipes.find(e => e.id === t);
                if (e && Ks(this.save, this.db).未解鎖.some(t => t.id === e.id)) {
                    this.say([ `尚未解鎖這道配方` ]);
                    return;
                }
                let n = Ps(this.save, t, this.db);
                if (n.ok) {
                    pn(`open`), this.noteSystem(n.text);
                    let e = this.db.recipes.find(e => e.id === t);
                    e && this.showItemGain(e.output.item, n.text);
                }
                this.say([ n.text ]), this.persist();
            } else if (e === `parent`) this.pickParent(t); else if (e === `takeback`) this.takeBack(t); else if (e === `dex-pick`) {
                let e = Number(t);
                if (!this.db.speciesById.get(e)) return;
                if (this.dexPick = e, this.mode = `dex`, this.touchUi()) {
                    this.rememberDexScroll(), this.dexDetailOpen = !0, this.render();
                    return;
                }
                this.ui.panel.querySelector(`.dexgrid`) && this.ui.panel.querySelector(`.dexdetail`) ? this.paintDexPick() : this.render();
            } else if (e === `dex-list`) this.dexDetailOpen = !1, this.mode = `dex`, this.render(); else if (e === `dex-status`) this.dexStatus = t === `caught` || t === `seen` || t === `unseen` || t === `open` || t === `locked` ? t : `all`, 
            this.render(); else if (e === `skill-toggle`) {
                let [e, n] = t.split(`|`), r = this.findMon(e);
                if (!r) return;
                this.skillFocus = n;
                let i = Lr(r, n);
                if (i === `full`) {
                    let e = r.equippedSkillIds ?? r.moves;
                    Ir(r, n, Math.max(0, e.length - 1)), this.skillJump = n, this.persist(), this.render(), 
                    this.skillJump = ``;
                } else i === `last` ? (this.notice = `至少保留一招出戰`, this.noticeMs = 2e3, this.render()) : (this.skillJump = n, 
                this.persist(), this.render(), this.skillJump = ``);
            } else if (e === `skill-replace` || e === `skill-skip`) {
                let n = this.skillOffers.shift(), r = n ? this.findMon(n.uid) : null;
                n && r && e === `skill-replace` && Ir(r, n.moveId, Number(t)), this.persist(), this.afterSkillNotes();
            } else if (e === `dex-cry`) {
                let e = this.db.speciesById.get(this.dexPick);
                e?.implemented && Zo(this.save, e.id) && an(An(e.id, e.types).cry, 0, e.id);
            } else if (e === `pace`) this.pace = t === `fast` || t === `skip` ? t : `normal`, 
            qc(this.pace), this.render(); else if (e === `fx`) this.fxMode = t === `減少特效` || t === `省電模式` ? Jd : qd, 
            Zd(this.fxMode), this.render(); else if (e === `mute-all`) It(), this.render(); else if (e === `footsteps`) Ht(`step`), 
            this.render(); else if (e === `audio-toggle` && we.includes(t)) Ht(t) && Wt(t), 
            this.render(); else if (e === `audio-preview` && we.includes(t)) Wt(t); else if (e === `audio-reset`) Ut(), 
            this.render(); else if (e === `battle-catch`) {
                let e = this.battle ? pi(this.battle, `clip`, this.save?.items.clip ?? 0, this.db) : `人物對戰不能收服`;
                if (e && this.battle?.kind !== `wild`) {
                    this.say([ e ]), this.render();
                    return;
                }
                this.battleMenu = `catch`, this.render();
            } else if (e === `catch-again`) {
                if (!this.lastCatchTool) return;
                if (this.lastCatchTool === `food` || this.lastCatchTool === `music`) {
                    this.battleMenu = `bond`, this.render();
                    return;
                }
                this.catchAsk = this.lastCatchTool, this.battleMenu = `cage`, this.render();
            } else if (e === `status-note`) {
                let e = +(t === `foe`), n = this.battle?.sides[e].party[this.battle.sides[e].active]?.status ?? null;
                this.say([ Ou(n) ]);
            } else if (e === `talk-review`) this.talkReview = !0, this.render(); else if (e === `talk-review-close`) this.talkReview = !1, 
            this.render(); else if (e === `catch-cage`) this.battleMenu = `cage`, this.render(); else if (e === `catch-bond`) this.battleMenu = `bond`, 
            this.render(); else if (e === `cage`) this.catchAsk = t, this.lastCatchTool = t, 
            this.render(); else if (e === `cage-ok`) {
                let e = this.catchAsk;
                this.catchAsk = ``, e && this.beginCage(e);
            } else if (e === `cage-cancel`) this.catchAsk = ``, this.battleMenu = `cage`, this.render(); else if (e === `bond-ready`) this.rhythmReady = !0, 
            this.startRhythm(); else if (e === `forfeit-ask`) this.forfeitAsk = !0, this.render(); else {
                if (e === `forfeit-ok`) return this.forfeitAsk = !1, this.localAct({
                    kind: `forfeit`
                });
                if (e === `forfeit-no`) this.forfeitAsk = !1, this.render(); else if (e === `battle-log`) this.showBattleLog = !0, 
                this.render(); else if (e === `battle-log-close`) this.showBattleLog = !1, this.render(); else if (e === `bond-food` || e === `bond-music`) {
                    if (this.bondOffer = e === `bond-food` ? `food` : `music`, this.lastCatchTool = this.bondOffer, 
                    this.bondOffer === `food` && !this.bondFoodReady()) {
                        this.say([ `背包裡沒有對方喜歡的食物` ]);
                        return;
                    }
                    this.rhythmReady = !1, this.battleMenu = `beat`, this.rhythm = {
                        started: this.timeMs,
                        judged: 0,
                        hits: 0,
                        judge: ``,
                        judgeUntil: 0,
                        cued: -1,
                        notes: []
                    }, this.render();
                } else {
                    if (e === `bond-beat`) return this.tapBeat();
                    if (e === `evo-keep` || e === `evo-cancel` || e === `level-ok`) return this.closeCurtain(e === `evo-cancel`);
                    if (e === `battle-moves` || e === `battle-party` || e === `battle-items` || e === `battle-forms` || e === `battle-main`) this.battleMenu = e === `battle-main` ? `main` : e.replace(`battle-`, ``), 
                    this.render(); else {
                        if (e === `move`) return this.localAct({
                            kind: `move`,
                            moveId: t
                        });
                        if (e === `switch`) return this.onSwitch(Number(t));
                        if (e === `bitem`) {
                            if (this.db.itemById.get(t)?.effect.catchPower) {
                                let e = this.battle ? pi(this.battle, t, this.save?.items[t] ?? 0, this.db) : `人物對戰不能收服`;
                                if (e) {
                                    this.say([ e ]), this.render();
                                    return;
                                }
                                return this.beginCage(t);
                            }
                            this.itemAsk = t, this.render();
                        } else {
                            if (e === `form`) return this.localAct({
                                kind: `transform`,
                                transformId: t
                            });
                            if (e === `catch`) this.battleMenu = `catch`, this.render(); else {
                                if (e === `run`) {
                                    if (this.battle && this.battle.kind !== `wild`) {
                                        this.forfeitAsk = !0, this.render();
                                        return;
                                    }
                                    return this.localAct({
                                        kind: `run`
                                    });
                                }
                                if (e === `forfeit`) this.forfeitAsk = !0, this.render(); else {
                                    if (e === `guest`) return void this.loginGuest();
                                    if (e === `chat-zone`) return this.sendChat(`zone`);
                                    if (e === `chat-world`) return this.sendChat(`world`);
                                    if (e === `challenge-near`) return this.challengeNear();
                                    if (e === `queue-join`) return this.zoneNet?.send({
                                        op: `queue`,
                                        join: !0
                                    });
                                    if (e === `queue-leave`) return this.zoneNet?.send({
                                        op: `queue`,
                                        join: !1
                                    });
                                    if (e === `room-open`) return void this.hostRoom();
                                    if (e === `friends`) return void this.showFriends();
                                    if (e === `accept` && this.challenge) this.zoneNet?.send({
                                        op: `answer`,
                                        fromId: this.challenge.fromId,
                                        yes: !0
                                    }), this.challenge = null; else if (e === `decline` && this.challenge) this.zoneNet?.send({
                                        op: `answer`,
                                        fromId: this.challenge.fromId,
                                        yes: !1
                                    }), this.challenge = null, this.render(); else {
                                        if (e === `leave-net`) return this.leaveNet();
                                        if (e === `host`) return void this.hostRoom();
                                        if (e === `join`) return this.joinRoom();
                                        if (e === `ready`) return this.fightSend({
                                            op: `ready`
                                        });
                                        if (e === `hangup`) {
                                            if (this.fightOn === `zone`) {
                                                this.zoneNet?.send({
                                                    op: `idle`
                                                }), this.fightOn = null, this.remote = null, this.mode = `networld`, this.battleMenu = `main`, 
                                                this.serverSave?.pendingOverflow ? this.openCourier() : this.render();
                                                return;
                                            }
                                            return this.hangup();
                                        }
                                        if (e === `rmove`) return this.fightSend({
                                            op: `action`,
                                            action: {
                                                kind: `move`,
                                                moveId: t
                                            }
                                        });
                                        if (e === `ritem`) {
                                            let e = this.db.itemById.get(t)?.effect.catchPower ? `catch` : `item`;
                                            return this.fightSend({
                                                op: `action`,
                                                action: {
                                                    kind: e,
                                                    itemId: t
                                                }
                                            });
                                        }
                                        if (e === `rform`) return this.fightSend({
                                            op: `action`,
                                            action: {
                                                kind: `transform`,
                                                transformId: t
                                            }
                                        });
                                        if (e === `rswitch`) return this.fightSend((this.fightOn, {
                                            op: `switch`,
                                            index: Number(t)
                                        }));
                                        if (e === `rforfeit`) return this.fightSend({
                                            op: `action`,
                                            action: {
                                                kind: `forfeit`
                                            }
                                        });
                                    }
                                }
                            }
                        }
                    }
                }
            }
        }
    }
    advance() {
        if (!this.lines.length) this.mode === `world` && this.interact(); else if (this.chars < (this.lines[0]?.length ?? 0)) this.chars = this.lines[0].length, 
        this.paintLog(); else {
            if (pn(`page`), this.lines.shift(), this.chars = this.mode === `opening` ? this.lines[0]?.length ?? 0 : 0, 
            this.charClock = 0, !this.lines.length) {
                let e = this.after;
                if (this.after = null, this.talkNpc = ``, pn(`close`), this.presenting && this.beats.length) {
                    this.beatHold = Jc(y1, this.pace), this.render();
                    return;
                }
                e?.(), this.clearAllMovementInput();
            }
            this.render();
        }
    }
    say(e, t) {
        this.clearTravelPose();
        let n = e.filter(Boolean);
        if (!n.length) {
            t?.();
            return;
        }
        this.lines.length || (this.chars = 0, this.charClock = 0);
        let r = Tu(n);
        this.talkLog = [ ...this.talkLog, ...r ].slice(-24), this.lines.push(...r), this.mode === `opening` && (this.chars = this.lines[0]?.length ?? 0), 
        t && (this.after = t), this.render();
    }
    beginNewJourney() {
        this.editOnArrival51=false;
        this.previous51={save:this.save,saveFault:this.saveFault};
        this.initialSeq51=this.save?.saveSeq??this.bootSeq52??0;
        this.soloAfterDelivery47=false;this.freshPending47=false;this.v44Browsing=false;
        this.save = null, this.heroLook = Rc(kc), this.heroNick = b1, this.heroDir = `down`, 
        this.heroWalk = !1, this.mode = `name`, this.render();
    }
    keyHelp() {
        return this.touchUi() ? `觸控：方向鍵移動，互動鍵交談，跑步鈕切換跑步，返回鍵關閉畫面。` : Y(`confirm`, this.binds) + ` 確認、` + Y(`back`, this.binds) + ` 返回、` + Y(`run`, this.binds) + ` 跑步、` + Y(`interact`, this.binds) + ` 交談。`;
    }
    exitHintText() {
        if (!this.save || !this.region) return ``;
        let e = this.db.placeById.get(this.region.id)?.exits.find(e => !e.open && e.x === this.save.x && e.y === this.save.y);
        if (e?.reason) return e.reason;
        let t = Yi(this.region.id, this.save.x, this.save.y, this.region.rows.length);
        if (t) return t;
        let n = Dd(this.region, this.save.x, this.save.y);
        if (n) return n;
        if (this.region.kind === `cave` && this.region.name === `礦洞`) {
            let e = Od(this.region, this.save.x, this.save.y);
            return `${Vd(this.save.y)}　${e}　回田埂路出口在南方`;
        }
        return ``;
    }
    restoreWorldFocus() {
        let e = document.activeElement;
        e instanceof HTMLElement && e !== document.body && e.blur(), this.ui.canvas.tabIndex = 0, 
        this.ui.canvas.focus({
            preventScroll: !0
        });
    }
    settleTalkStance(e, t) {
        let n = this.save;
        if (!n || Na(n.x, n.y, e, t, this.follow.x, this.follow.y)) return;
        let r = Pa(n.x, n.y, e, t, this.followGate());
        this.follow = {
            ...this.follow,
            x: r.x,
            y: r.y,
            fromX: r.x,
            fromY: r.y,
            dir: Ma(r.x, r.y, e, t)
        }, this.followX = r.x, this.followY = r.y;
    }
    navPinText() {
        let e = this.save, t = this.region, n = l_(e);
        if (!e || !t || !n) return ``;
        let r = n.mapId ?? (n.place === `田埂路` ? `field-route` : n.place === `礦洞` ? `cave-ore` : `bay-town`);
        if (t.id === `cave-ore` && r !== `cave-ore`) return Ca(`田埂路`, Ea(t, e.x, e.y, `field-route`, this.db.tiles), `到出口`);
        if (t.id !== r) return Ca(n.place, Ea(t, e.x, e.y, r, this.db.tiles), `到出口`);
        let i = t.npcs.find(e => e.name.includes(n.person.replace(`新手嚮導・`, ``)) || n.person.includes(e.name));
        if (!i) return Ca(n.place, 1, `到對話格`);
        let a = Sa(t, e.x, e.y, i.x, i.y, this.db.tiles), o = Math.abs(e.x - i.x) + Math.abs(e.y - i.y) <= 1;
        return Ca(n.place, o ? 0 : a, `到對話格`);
    }
    bondFoodReady() {
        let e = this.battle?.sides[1].party[this.battle.sides[1].active], t = e ? this.db.speciesById.get(e.mon.speciesId)?.catchPref?.food : ``, n = t ? ui(this.db, t) : void 0;
        return !!n && !!this.save && (this.save.items[n] ?? 0) > 0;
    }
    syncFollower() {
        if (!this.save) return;
        let e = this.save.party, t = e[this.save.follower];
        if (t && !t.isEgg && t.hp > 0) return;
        let n = Ro(e, this.save.follower);
        if (n >= 0) {
            this.save.follower = n;
            return;
        }
        let r = zo(e, this.save.follower);
        r >= 0 && (this.save.follower = r);
    }
    followMon() {
        let e = this.save?.party ?? [], t = zo(e, this.save?.follower ?? 0);
        return t >= 0 ? e[t] : void 0;
    }
    carryMountIndex() {
        let e = this.save;
        if (!e) return -1;
        let t = this.followMon();
        return t && t.hp > 0 && ra(this.db.speciesById.get(t.speciesId)) && da(t, this.db, e.flags, !0).ok ? e.party.findIndex(e => e.uid === t.uid) : e.party.findIndex(t => t.hp > 0 && !t.isEgg && ra(this.db.speciesById.get(t.speciesId)) && da(t, this.db, e.flags, !0).ok);
    }
    confirmName(e) {
        studio50.commitLook(this);
        this.draft = Fc(e || this.heroNick), this.heroNick = this.draft, this.mode = `opening`, 
        this.beginOpening();
    }
    async beginOpening() {
        this.paintLoadGate(0, Cl.length, `正在更新遊戲資源…`);
        let e = await cl(Cl, (e, t) => {
            this.paintLoadGate(e, t, Dl(e, t));
        });
        e.length ? this.paintLoadGate(Math.max(0, Cl.length - e.length), Cl.length, `連線不穩，部分圖檔未下載完成`, !0) : (await this.closeLoadGate(), 
        this.say(this.db.opening.lines, () => {
            this.mode = `pick`, this.render();
        }));
    }
    draft=``;
    blank(e) {
        let t = this.db.newGame;
        return {
            version: 1,
            formatVersion: 2,
            saveSeq: 0,
            playerName: Fc(e),
            playerNickname: Fc(e),
            playerAppearance: Rc(this.heroLook),
            slot: this.slot,
            shells: t.shells,
            items: {
                ...t.items
            },
            party: [],
            box: [],
            flags: [],
            quests: {},
            beaten: [],
            seen: [],
            caught: [],
            map: t.map,
            x: t.x,
            y: t.y,
            steps: 0,
            playMs: 0,
            follower: 0,
            riding: !1,
            respawn: {
                map: t.map,
                x: t.x,
                y: t.y
            },
            daycare: [],
            npcShift: {},
            skills: [],
            dir: `down`,
            settledEncounters: [],
            phoneLines: []
        };
    }
    async choose(e) {
        if (this.save && this.repick && this.canRepick()) {
            if (!this.db.quiz.candidates.some(t => t.speciesId === e)) return;
            let t = To(e, 5, this.db, this.rng);
            this.rng = t.seed, this.save.party = [ t.mon ], this.save.follower = 0, this.mark(e, !0), 
            this.mode = `world`, this.repick = !1, this.say([ `換成了` + (this.db.speciesById.get(e)?.name ?? ``) ]), 
            this.persist();
            return;
        }
        if (this.save?.party.length || !this.db.quiz.candidates.some(t => t.speciesId === e)) return;
        let t = this.blank(this.draft || b1), n = To(e, 5, this.db, this.rng);
        if(this.previous51)t.saveSeq=this.initialSeq51;
        this.previous51=null;
        this.rng = n.seed, t.party = [ n.mon ], t.seen = this.db.quiz.candidates.map(e => e.speciesId), 
        t.caught = [ e ], this.save = t, this.mark(e, !0), g_(t, {
            kind: `flag`,
            id: `partner_ready`
        }, this.db), this.persist(), this.worldWanted = !0, this.paintLoadGate(0, 1, `正在更新遊戲資源…`), 
        this.freshPending47=true;
        if(await this.enter(t.map,t.x,t.y)){
            this.freshPending47=false;
            this.persist();
            await this.startSolo47(true);
        }
    }
    paintLoadGate(e, t, n, r = !1) {
        let i = this.ui.stage.querySelector(`#loadgate`);
        if (!(i instanceof HTMLElement)) return;
        i.hidden = !1, i.classList.toggle(`failed`, r), i.classList.remove(`leaving`);
        let a = Ol(e, t), o = i.querySelector(`#loadfill`);
        o instanceof HTMLElement && (o.style.width = a + `%`);
        let s = i.querySelector(`#loadpct`);
        s && (s.textContent = a + `%`);
        let c = i.querySelector(`#loadstatus`);
        c && (c.textContent = r ? `連線不穩，部分圖檔未下載完成` : n);
        let l = i.querySelector(`#loadfail`), u = i.querySelector(`#loadretry`);
        l instanceof HTMLElement && (l.hidden = !r), u instanceof HTMLElement && (u.hidden = !r), 
        this.loadGate = r ? `fail` : `loading`;
    }
    closeLoadGate() {
        let e = this.ui.stage.querySelector(`#loadgate`);
        return !(e instanceof HTMLElement) || e.hidden ? (this.loadGate = `off`, Promise.resolve()) : (e.classList.add(`leaving`), 
        new Promise(t => {
            window.setTimeout(() => {
                e.hidden = !0, e.classList.remove(`leaving`, `failed`), this.loadGate = `off`, t();
            }, 280);
        }));
    }
    sceneUrls(e) {
        let t = this.save?.party ?? this.serverSave?.party ?? [];
        return El({
            mapId: e.id,
            npcs: e.npcs,
            gender: Lc(this.save?.playerAppearance ?? this.serverSave?.playerAppearance).gender,
            outfit: Lc(this.save?.playerAppearance ?? this.serverSave?.playerAppearance).outfit,
            partyArt: t.filter(e => !e.isEgg).map(e => this.artUrl(e.speciesId))
        });
    }
    async ensureScene(e, t, n = !1) {
        let r = ++this.loadToken;
        t && this.paintLoadGate(0, 1, n ? `正在準備場景…` : `正在更新遊戲資源…`);
        let i = this.sceneUrls(e), a = await cl(i, (e, i) => {
            r === this.loadToken && t && this.paintLoadGate(e, i, Dl(e, i, n));
        });
        return r === this.loadToken ? a.length ? (this.sceneReady = !1, this.paintLoadGate(Math.max(0, i.length - a.length), i.length, `連線不穩，部分圖檔未下載完成`, !0), 
        !1) : (this.sceneReady = !0, this.loadGate !== `off` && await this.closeLoadGate(), 
        !0) : null;
    }
    async revealWhenReady(e) {
        if (this.sceneReady && this.loadGate === `off`) e(); else {
            if (this.paintLoadGate(0, 1, `正在更新遊戲資源…`), this.sceneTask) {
                if (!await this.sceneTask) return;
            } else if (this.save && !await this.enter(this.save.map, this.save.x, this.save.y)) return;
            this.sceneReady && (this.loadGate !== `off` && await this.closeLoadGate(), e());
        }
    }
    async enter(e, t, n) {
        this.clearTravelPose();
        let r = this.region, i = this.sceneReady, a;
        try {
            a = await be(e);
        } catch {
            return this.notice = `這一區還沒準備好，先留在原地。`, this.noticeMs = 2400, this.render(), !1;
        }
        let o = sl(this.sceneUrls(a)), s = !o && !r && (this.worldWanted || this.mode === `world` || this.mode === `networld` || this.loadGate !== `off`);
        s && this.paintLoadGate(0, 1, `正在更新遊戲資源…`), r || (this.sceneReady = !1);
        let c = await this.ensureScene(a, s, o);
        if (c !== !0) return this.region = r, this.sceneReady = i && !!r, this.loadGate !== `off` && await this.closeLoadGate(), 
        this.notice = `這一區還沒準備好，先留在原地。`, this.noticeMs = 2400, c === !1 && !r && (this.pendingScene = {
            map: e,
            x: t,
            y: n
        }), this.render(), !1;
        let l = !!this.region && this.region.id !== e;
        if (this.region = a, !this.save) return !1;
        this.save.map = e, this.save.x = t, this.save.y = n, this.save.dir = this.dir, this.chatWelcomed || (this.chatWelcomed = !0, 
        this.noteSystem(`歡迎來到《伴途》。`)), l && (this.noteSystem(`來到` + a.name), this.mapFade = 1, 
        this.banner = a.name + `　已記下行程`, this.bannerMs = 1400, this.notice = `已記下行程`, this.noticeMs = 1600, 
        this.gateLock = !0, mn()), this.viewX = this.save.x, this.viewY = this.save.y, this.walkAge = 9999, 
        this.resetFollow(), this.dust = [], this.pendingWild = null, this.encounterWait = 0, 
        this.encounterWild = null, this.talkNpc = ``, this.talkNod = 0, this.snapCamera();
        let u = a.rows[n] ?? ``, d = this.save.riding ? da(this.followMon(), this.db, this.save.flags).ride : void 0;
        fa(u[t] ?? `#`, a.kind, d, this.db.tiles) || (this.save.x = a.spawn.x, this.save.y = a.spawn.y), 
        this.resetFollow(), this.viewX = this.save.x, this.viewY = this.save.y, this.snapCamera(), 
        a.respawn && (this.save.respawn = {
            map: e,
            x: this.save.x,
            y: this.save.y
        }), e === `field-route` && W_(this.save, `left_town`), h_(this.save, e), this.terrainSaid = ``, 
        this.noteTerrain();
        let f = this.noteChapterArrival(e);
        return this.persist(), this.turnGate = ma(this.dir), this.moveInput.resumeHeld(), 
        this.restoreWorldFocus(), this.chatOpen = du(), this.render(), f.length && this.say(f), 
        !0;
    }
    noteChapterArrival(e) {
        let t = this.save;
        if (!t) return [];
        let n = [];
        return e === `cave-ore` && !t.flags.includes(`entered_cave`) && (n.push(K_), n.push(...g_(t, {
            kind: `flag`,
            id: `entered_cave`
        }, this.db))), e === `bay-town` && s1(t) && this.openEnding(), n;
    }
    openEnding() {
        this.save && s1(this.save) && (this.mode = `ending`, this.lines = [], this.render());
    }
    endingPanel() {
        let e = this.save;
        if (!e) return ``;
        let t = c1(e, this.db), n = [ [ `旅人名稱`, t.traveler ], [ `同行萌伴`, t.companions ], [ `最高等級`, t.topLevel ], [ `已見圖鑑數`, t.seen ], [ `已收服數`, t.caught ], [ `完成委託數`, t.quests ] ].map(([e, t]) => `<p class="endrow"><span>${Q(e)}</span><b>${Q(t)}</b></p>`).join(``), r = u1.map(e => `<div class="endpreview"><i aria-hidden="true"></i><div><b>${Q(e.name)}</b><p>${Q(e.text)}</p></div></div>`).join(``);
        return `<div class="endingcard card"><h3>${Q(o1)}</h3><p>${Q(G_[1] ?? ``)}</p><div class="endgrid">${n}</div><div class="endpreviews">${r}</div><button class="primary" data-act="ending-copy">複製成果文字</button><button data-act="ending-feedback">意見回饋</button><button data-act="ending-continue">繼續自由探索</button></div>`;
    }
    considerHeldMove() {
        let e = this.heldDir(), t = ha(this.turnGate, e, this.timeMs, void 0, this.tapMode === `step`);
        return this.turnGate = t.gate, t.action === `turn` ? (this.dir = t.gate.facing, 
        this.turnAge = 0, this.save && (this.save.dir = this.dir), !1) : t.action === `step` && e ? this.tryMove(e) : !1;
    }
    heldDir() {
        return this.moveInput.heldDir();
    }
    tryMove(e) {
        let t = this.save, n = this.region;
        if (!t || !n || this.busy || this.lines.length || this.bang > 0 || this.encounterWait > 0 || this.defeatShow || this.catchResult || this.rideMotion || this.mineAsk) return !1;
        let r = t.riding ? da(this.followMon(), this.db, t.flags).ride : void 0, i = xa({
            map: t.map,
            x: t.x,
            y: t.y,
            dir: e
        }, e, n, this.db.tiles, r);
        if (this.dir = e, t.dir = e, !i.moved) return this.follow = ef(this.follow), Ti(this.lastBump, this.timeMs) && (this.lastBump = this.timeMs, 
        this.blocked = 1, fn()), !1;
        let a = n.rows[i.y]?.[i.x] ?? `.`;
        this.busy = !0;
        try {
            this.walkFromX = t.x, this.walkFromY = t.y;
            let e = t.x, r = t.y;
            if (t.x = i.x, t.y = i.y, this.trail = cf(this.trail, e, r), this.trail = cf(this.trail, t.x, t.y), 
            this.follow = uf(this.follow, this.trail, t.x, t.y, this.followGate()), t.steps++, 
            this.walkStride += 1, this.stepFoot = this.stepParity, this.stepParity = Ko(this.stepParity), 
            this.walkAge = 0, this.walkSpan = t.riding ? sa(this.wantsSprint()) : pa(!!t.riding, this.wantsRun()), 
            this.settleAge = 180, this.viewX = this.walkFromX, this.viewY = this.walkFromY, 
            this.stepCue = 0, un(wi(a, n.kind), this.wantsRun() ? 110 : void 0), this.hatch(), 
            this.noteTerrain(), i.exit && !this.gateLock) return i.exit.map === `cave-ore` && t.map === `field-route` ? (t.x = e, 
            t.y = r, this.viewX = e, this.viewY = r, this.mineAsk = !0, this.mineExit = {
                map: i.exit.map,
                x: i.exit.x,
                y: i.exit.y
            }, this.busy = !1, this.render(), !1) : (this.enter(i.exit.map, i.exit.x, i.exit.y).finally(() => {
                this.busy = !1;
            }), !1);
            if (this.gateLock = !1, ed(t.map, t.x, t.y) && (this.notice = Xu(), this.noticeMs = 2400), 
            n.id === `field-route` && i.x === 31 && (i.y === 10 || i.y === 11) && this.say([ `前方新區域籌備中` ]), 
            this.db.tiles[a]?.encounter && !t.riding) {
                W_(t, `entered_grass`), this.grassBurst = 1, en();
                let [e, n] = z(this.rng);
                if (this.rng = n, e < .18) {
                    let e = this.pickWild(a);
                    e && (this.pendingWild = e);
                }
            }
            return !0;
        } finally {
            (!i.exit || this.gateLock) && (this.busy = !1);
        }
    }
    front() {
        let [e, t] = d1[this.dir];
        return {
            x: (this.save?.x ?? 0) + e,
            y: (this.save?.y ?? 0) + t
        };
    }
    interact() {
        let e = this.save, t = this.region;
        if (!e || !t || this.mode !== `world`) return;
        let n = t.divePoints.find(t => t.x === e.x && t.y === e.y);
        if (n) {
            let e = this.activeMon(), t = e ? Ug(e, this.db) : `none`;
            e && Gg(t, n.minTier) ? this.enter(n.map, n.tx, n.ty) : this.say([ `潛不下去` ]);
            return;
        }
        let r = t.surfaces.find(t => t.x === e.x && t.y === e.y);
        if (r) {
            this.enter(r.map, r.tx, r.ty);
            return;
        }
        let i = this.front(), a = Gf(t, e.x, e.y, this.dir, this.db.tiles);
        if (a?.kind === `npc`) {
            let t = a.npc;
            this.dir = Ma(e.x, e.y, t.x, t.y), this.settleTalkStance(t.x, t.y), this.interactHop = 1, 
            this.banner = t.shop || t.heal ? `交付` : `交談`, this.bannerMs = 700, this.talk(t);
            return;
        }
        if (a?.kind === `sign`) {
            let e = [ a.sign.text ];
            this.interactHop = 1, this.banner = a.sign.text.includes(`箱`) ? `開箱` : `查看`, this.bannerMs = 700, 
            t.id === `cave-ore` && a.sign.x === 21 && a.sign.y === 32 && this.save && (e.push(...g_(this.save, {
                kind: `flag`,
                id: `read_cave_sign`
            }, this.db)), this.persist()), this.say(e);
            return;
        }
        if (this.followMon() && this.follow.x === i.x && this.follow.y === i.y) {
            this.mateAsk = `menu`, this.render();
            return;
        }
        if (Su(t.id, e.x, e.y) || Su(t.id, i.x, i.y)) {
            this.inspectDiscovery();
            return;
        }
        if (Cu(t.id, e.x, e.y) || Cu(t.id, i.x, i.y)) {
            this.say([ `幼伴從育幼區探出頭來，看了你一眼又縮回去。可以隨時離開。` ]);
            return;
        }
        let o = wu(t.id, e.x, e.y) || wu(t.id, i.x, i.y);
        o === `empty` ? this.say([ `這塊是空田，可以之後再來採收。現在沒有成熟作物。` ]) : o === `ripe` && this.say([ `這塊是成熟田，稻穗已經低頭。旁邊空田還沒長好。` ]);
    }
    greetFollower(e) {
        this.petFollower(e);
    }
    petFollower(e = this.followMon()?.speciesId ?? 0) {
        this.followerHappy = 1, this.interactHop = 1, this.banner = `摸頭`, this.bannerMs = 700;
        let t = this.db.speciesById.get(e);
        an(An(e, t?.types ?? []).cry, 0, e);
        let n = this.followMon(), r = n ? Cf(n.affection) : ``;
        n && r && this.save && !(this.save.bondMoves ?? []).includes(n.uid) ? (this.save.bondMoves = [ ...this.save.bondMoves ?? [], n.uid ], 
        this.persist(), this.say([ (t?.name ?? `萌伴`) + `開心地靠了過來`, `親密動作解鎖：` + r ])) : this.say([ (t?.name ?? `萌伴`) + `開心地靠了過來` ]);
    }
    confirmFeed() {
        let e = this.save, t = this.followMon();
        if (this.mateAsk = ``, !e || !t) {
            this.render();
            return;
        }
        let n = e.items.kin_fruit ?? 0;
        n <= 0 ? this.say([ `背包裡沒有親緣果，這次沒有餵食。` ]) : (e.items.kin_fruit = n - 1, t.affection += 4, 
        this.followerHappy = 1, this.banner = `餵食`, this.bannerMs = 700, this.persist(), 
        this.say([ B(t, this.db) + `吃下親緣果，親密上升了。` ]));
    }
    guidePanel() {
        let e = Cc(this.guidePage, S1(this.save?.playerNickname || this.save?.playerName)), t = e.lines.map(e => `<p>${Q(e)}</p>`).join(``);
        return e.menu ? `<div class="card">${t}</div><div class="talkmenu">${bc.map(e => `<button data-act="guide-topic" data-arg="${e.id}">${Q(e.title)}</button>`).join(``)}</div><div class="talkactions"><button data-act="guide-all">一次看完完整導覽</button><button data-act="close">結束對話</button></div>` : `<div class="card"><h3>${Q(e.title)}</h3>${t}</div><div class="talkactions"><button data-act="guide-menu">回主題選單</button><button data-act="close">結束對話</button></div>`;
    }
    talkPanel() {
        if (this.closedV44) return "";
        if (!fl(this.talkNpc) || this.talkNpc === `mishu`) return ``;
        let e = this.region?.npcs.find(e => e.id === this.talkNpc), t = this.save && this.talkNpc === `nanny` ? X_(`nanny`, this.save, this.db).lines : [];
        return `<div class="card">${(this.talkHealed ? [ gl ] : t.length ? t : e?.lines ?? []).map(e => `<p>${Q(e)}</p>`).join(``)}</div><div class="talkactions">${hl(this.talkNpc, this.talkHealed).map(e => `<button data-act="${e.act}">${Q(e.label)}</button>`).join(``)}</div>`;
    }
    noteSystem(e) {
        e && (this.chatLog.push(Zl(e)), this.chatLog.length > 80 && this.chatLog.shift());
    }
    sendLocalChat() {
        let e = this.ui.chat.querySelector(`#chat-input`);
        if (!(e instanceof HTMLInputElement)) return;
        let t = e.value.trim();
        t && (this.chatLog.push(Ql(t, this.chatSpeak, new Date, S1(this.save?.playerNickname || this.save?.playerName))), 
        this.chatLog.length > 80 && this.chatLog.shift(), e.value = ``, this.paintChat(), 
        e.focus());
    }
    paintChat() {
        let e = this.ui.chat, t = this.mode === `guide` || this.mode === `talk` || this.lines.length > 0, n = this.mode === `networld` && nu(!0, this.mode, t || !!this.catchResult || this.skillAsk) || this.soloChat && this.mode === `world` && !t && !this.catchResult && !this.skillAsk;
        if (n && e.hidden && (this.chatOpen = du()), e.hidden = !n, !n) {
            let t = e.querySelector(`#chat-input`);
            t instanceof HTMLInputElement && document.activeElement === t && t.blur();
            return;
        }
        let r = e.querySelector(`#chat-input`);
        r instanceof HTMLInputElement && (r.placeholder = `輸入訊息，按` + Y(`confirm`, this.binds) + `送出…`), 
        e.dataset.ready || (this.chatOpen = du(), e.dataset.ready = `1`, this.chatBox = lu(localStorage, this.ui.stage.clientWidth || 1280, this.ui.stage.clientHeight || 720), 
        e.innerHTML = `<button type="button" class="chatfold" data-chat="fold">聊天</button><div class="chatpanel"><div class="chatbar"><span class="chatgrip" aria-hidden="true">拖移</span><div class="chattabs"></div></div><div class="chatlog"></div><div class="chatcompose"><button type="button" data-chat="speak"></button><input id="chat-input" maxlength="80" placeholder="輸入訊息，按確認鍵送出…"><button type="button" data-chat="send">送出</button></div><button type="button" class="chatresize chatresize-ne" data-resize="ne" aria-label="縮放聊天"></button><button type="button" class="chatresize chatresize-se" data-resize="se" aria-label="縮放聊天"></button></div>`, 
        this.bindChatDock(e), e.addEventListener(`click`, e => {
            if (this.chatMoved) {
                this.chatMoved = !1;
                return;
            }
            let t = e.target.closest(`button`);
            t && !t.dataset.resize && (t.dataset.chat === `fold` && this.onAct(`chat-fold`, ``), 
            t.dataset.chat === `speak` && this.onAct(`chat-speak`, ``), t.dataset.chat === `send` && this.onAct(`chat-send`, ``), 
            t.dataset.tab && this.onAct(`chat-tab`, t.dataset.tab));
        }), e.querySelector(`#chat-input`)?.addEventListener(`keydown`, e => {
            let t = e;
            t.stopPropagation(), t.key === `Enter` && (t.preventDefault(), this.sendLocalChat()), 
            t.key === `Escape` && (t.preventDefault(), t.target.blur());
        })), e.classList.toggle(`folded`, !this.chatOpen);
        let i = e.querySelector(`.chattabs`);
        i && (i.innerHTML = Yl.map(e => `<button type="button" data-tab="${e.id}" class="${this.chatTab === e.id ? `on` : ``}">${e.label}</button>`).join(``) + `<button type="button" data-chat="fold">收合／展開</button>`);
        let a = e.querySelector(`.chatlog`);
        a && (a.innerHTML = $l(this.chatLog, this.chatTab).slice(-30).map(e => `<p>${Q(eu(e))}</p>`).join(``));
        let o = e.querySelector(`[data-chat="speak"]`);
        o && (o.textContent = this.chatSpeak === `world` ? `世界` : `地區`), this.fitChatDock();
    }
    chatView() {
        return {
            w: this.ui.stage.clientWidth || 1280,
            h: this.ui.stage.clientHeight || 720
        };
    }
    fitChatDock() {
        let e = this.ui.chat;
        if (e.hidden) return;
        let t = this.chatView(), n = su(this.chatBox, t.w, t.h, !1);
        n.x !== this.chatBox.x || n.y !== this.chatBox.y || n.w !== this.chatBox.w || n.h !== this.chatBox.h ? (this.chatBox = n, 
        uu(localStorage, this.chatBox)) : this.chatBox = n;
        let r = !this.chatOpen, i = su(this.chatBox, t.w, t.h, r);
        if (r && t.h > t.w) {
            let e = Math.round(this.ui.canvas.getBoundingClientRect().height || t.w * 9 / 16);
            i.w = Math.max(i.w, 72), i.h = Math.max(i.h, 36), i.y = Math.max(e + 198, t.h - 228), 
            i.x = 156;
        }
        e.style.left = i.x + `px`, e.style.top = i.y + `px`, e.style.right = `auto`, e.style.bottom = `auto`, 
        e.style.width = r ? `auto` : i.w + `px`, e.style.height = r ? `auto` : i.h + `px`;
    }
    bindChatDock(e) {
        let t = e => {
            let t = this.ui.stage.getBoundingClientRect(), n = t.width / (this.ui.stage.clientWidth || t.width || 1), r = t.height / (this.ui.stage.clientHeight || t.height || 1);
            return {
                x: (e.clientX - t.left) / (n || 1),
                y: (e.clientY - t.top) / (r || 1)
            };
        };
        e.addEventListener(`pointerdown`, n => {
            let r = n.target;
            if (r.closest(`input`)) return;
            let i = r.closest(`[data-resize]`), a = r.closest(`.chatbar, .chatfold, .chatgrip`);
            if (!i && !a || !i && r.closest(`button`) && !r.closest(`.chatfold`)) return;
            n.preventDefault(), n.stopPropagation();
            let o = t(n);
            this.chatDrag = {
                kind: i?.dataset.resize === `ne` ? `ne` : i ? `se` : `move`,
                x: o.x,
                y: o.y,
                box: {
                    ...this.chatBox
                },
                moved: !1,
                fold: !!r.closest(`.chatfold`)
            }, e.setPointerCapture(n.pointerId);
        }), e.addEventListener(`pointermove`, e => {
            if (!this.chatDrag) return;
            let n = t(e), r = n.x - this.chatDrag.x, i = n.y - this.chatDrag.y;
            Math.hypot(r, i) >= 6 && (this.chatDrag.moved = !0);
            let a = this.chatView();
            if (this.chatDrag.kind === `move`) {
                let e = su({
                    ...this.chatDrag.box,
                    x: this.chatDrag.box.x + r,
                    y: this.chatDrag.box.y + i
                }, a.w, a.h, !this.chatOpen);
                this.chatBox = {
                    ...this.chatDrag.box,
                    x: e.x,
                    y: e.y
                };
            } else this.chatBox = cu(this.chatDrag.box, this.chatDrag.kind, r, i, a.w, a.h);
            this.fitChatDock();
        });
        let n = e => {
            if (!this.chatDrag) return;
            let t = this.chatDrag.moved, n = e.type === `pointerup` && !t && this.chatDrag.fold;
            this.chatDrag = null, this.chatMoved = t || n, t && uu(localStorage, this.chatBox), 
            n && this.onAct(`chat-fold`, ``);
        };
        e.addEventListener(`pointerup`, n), e.addEventListener(`pointercancel`, n);
    }
    guide52() {
        if(!this.save)return;
        this.mode='world';this.talkNpc='mishu';this.guideOffer=false;this.closedV44=null;
        const s=this.save,reply=X_('mishu',s,this.db),lines=[...reply.lines];
        if(reply.claimId==='quest_start'){
            if(Z(s,'quest_field_call')==='可接')lines.push(...X_('mishu',s,this.db).lines);
            lines.push('往東走到田埂路，收服一隻野生萌伴，再回來找我。晚上也能透過手帖交付委託。')
        }else if(reply.claimId==='quest_field_call'){
            lines.push('田務在田埂路西邊入口的上方。打開導覽選「委託・田務」，就能去找他對戰。')
        }else if(reply.claimId==='quest_poach')lines.push('雙晶礦洞在田埂路南邊。和洞監交談，就可以挑戰他的試煉。');
        this.persist();this.say(lines)
    }
    talk(e) {
        if(e.id==='mishu'&&this.overlay47)return this.guide52();
        this.talkNpc = e.id, this.talkNod = 1, pn(`open`);
        let t = this.save;
        if (!t) return;
        this.closedV44 = null; if (N44.npcPose(e.id,N44.current(t)).closed) { this.closedV44={region:this.region.id,id:e.id}; this.mode="talk"; this.render(); return; }
        if (Hf(e) === `guide`) {
            let n = X_(e.id, t, this.db);
            if ((n.claimId || n.acceptId) && (this.persist(), this.interactHop = 1, this.banner = n.claimId ? `遞交` : `點頭`, 
            this.bannerMs = 700), n.lines.length && (n.claimId || n.acceptId || a_(t).some(e => e.state !== `未開放` && e.state !== `已完成`))) {
                this.say(n.lines, () => {
                    this.guideOffer = !!n.claimId, this.mode = `world`, this.restoreWorldFocus(), this.render();
                });
                return;
            }
            this.guideOffer = !0, this.mode = `world`, this.restoreWorldFocus(), this.render();
            return;
        }
        if (e.id === `nanny` || e.id === `smith` || e.id === `shopkeep`) {
            this.talkHealed = !1, this.mode = `talk`, this.render();
            return;
        }
        let n = X_(e.id, t, this.db), r = n.lines.length ? [ ...n.lines ] : [ ...e.lines ];
        e.id === `g9n` && r.push(...g_(t, {
            kind: `flag`,
            id: `met_warden`
        }, this.db)), this.persist(), e.heal && (this.heal(), pn(`open`), r.push(e.daycare ? `整隊萌伴的體力恢復了，異常狀態也清除了` : `體力恢復了`)), 
        e.gift && !t.flags.includes(e.gift.flag) && (Ds(t, e.gift.item, e.gift.count), r.push(...g_(t, {
            kind: `flag`,
            id: e.gift.flag
        }, this.db)), r.push(`拿到了` + (this.db.itemById.get(e.gift.item)?.name ?? ``)), this.showItemGain(e.gift.item, `拿到了` + (this.db.itemById.get(e.gift.item)?.name ?? ``)), 
        this.persist()), this.say(r, () => {
            if (e.shop) this.shopId = e.shop, this.mode = `shop`; else if (e.forge) this.mode = `forge`; else if (e.daycare) this.nurseryVisit = !0, 
            this.mode = `daycare`; else if (n.challenge) {
                this.trainerId = n.challenge, this.challengeAsk = n.challenge, this.mode = `world`, 
                this.render();
                return;
            } else if (e.trainer && !n.lines.length) {
                this.tryTrainer(e.trainer);
                return;
            } else e.quiz && (this.mode = `world`);
            this.render();
        });
    }
    questDuel52(id){
        const q={g1:'quest_g1',poach1:'quest_poach',g9:'quest_g9'}[id];
        if(!q||!this.save)return;
        const lock=Z(this.save,q);
        if(lock==='未開放')return this.say([id==='g1'?'先找晨露鎮的米穗完成初次委託，再收服一隻野生萌伴，回去向她交付田埂路委託。':id==='poach1'?'先找田務接受巡田委託。勝利後再和他交談，交付委託。':'請先救出籠中的萌伴，再回晨露鎮向米穗回報。']);
        const npc=({g1:'g1n',g9:'g9n',poach1:'poach'})[id];
        const reply=X_(npc,this.save,this.db);
        if(id==='g9')W_(this.save,'met_warden');
        this.persist();
        this.say(reply.lines?.length?reply.lines:['這場試煉已經結束了。'],()=>{
           if(reply.challenge&&!this.save.beaten.includes(reply.challenge)){
             this.trainerId=reply.challenge;this.challengeAsk=reply.challenge;
           }
           this.mode='world';this.render();
        })
    }
    tryTrainer(e) {
        let t = this.db.trainerById.get(e), n = this.save;
        t && n && (e === this.db.world.progression.finalTrainer && n.flags.includes(this.db.world.progression.victoryFlag) ? this.say([ this.db.world.progression.winText ]) : e === this.db.world.progression.finalTrainer && Fs(n, this.db) < this.db.world.progression.required ? this.say([ this.db.world.progression.lockedText ]) : (this.trainerId = e, 
        this.say(t.intro, () => {
            this.challengeAsk = e, this.render();
        })));
    }
    startWild(e, t) {
        let n = this.save;
        if (!n) return;
        if (n.pendingOverflow) {
            this.openCourier();
            return;
        }
        let r = To(e, t, this.db, this.rng);
        this.rng = r.seed;
        let i = this.db.speciesById.get(e)?.name ?? `夥伴`;
        this.mark(e, !1), W_(n, `encountered`), this.noteSystem(`遇見了野生的` + i), this.beginBattle(`wild`, [ r.mon ], `野生`, [ `野生的` + i + `出現了！` ]);
    }
    startTrainer(e) {
        let t = e.map(e => {
            let t = To(e.speciesId, e.level, this.db, this.rng);
            return this.rng = t.seed, this.mark(e.speciesId, !1), t.mon;
        }), n = this.db.trainerById.get(this.trainerId);
        this.beginBattle(`trainer`, t, n?.name ?? `對手`, []);
    }
    beginBattle(e, t, n, r) {
        let i = this.save;
        if (!i) return;
        this.challengeAsk = ``, this.mineAsk = !1;
        let a = i.party.filter(e => !e.isEgg);
        if (!a.some(e => e.hp > 0)) {
            this.say([ `沒有能戰鬥的夥伴` ]);
            return;
        }
        let o = {
            name: i.playerName,
            party: a.map(e => Sg(e, this.db, i.skills)),
            active: Vo(a, Math.min(i.follower, Math.max(0, a.length - 1)))
        }, s = {
            name: n,
            party: t.map(e => Sg(e, this.db)),
            active: 0
        };
        this.battle = Cg(e, o, s, this.rng), this.battleSeq += 1, this.battleId = `battle-` + this.battleSeq, 
        this.settleCard = null, this.battle.catchTries = t[0] ? ai(i, ii(i.map, t[0].speciesId, t[0].uid)) : 0, 
        this.battle.bondTries = t[0] ? si(i, ii(i.map, t[0].speciesId, t[0].uid)) : 0, this.battleLog = [], 
        this.lastMoveName = ``, this.showBattleLog = !1, this.forfeitAsk = !1, this.catchLock = !1, 
        this.encounterId = ii(i.map, t[0]?.speciesId ?? 0, t[0]?.uid ?? `wild`), this.clearAllMovementInput(), 
        this.clips = {
            0: null,
            1: null
        }, this.queues = {
            0: [],
            1: []
        }, this.fx = _g(), this.battleMenu = `main`, this.mode = `battle`, this.needPlayerSwitch = !1, 
        this.needAiSwitch = !1, this.battleFade = 1, this.shownHp = [ o.party[o.active]?.mon.hp ?? 0, s.party[0]?.mon.hp ?? 0 ], 
        this.shownExp = o.party[o.active]?.mon.exp ?? 0, this.lowHpCued = !1, this.typeHintShown = !1, 
        this.itemAsk = ``, this.starNote = ``, this.cageShow = null, this.rhythm = null, 
        this.curtain = null, this.pendingEvolve = null, this.hpFrom = [ ...this.shownHp ], 
        this.hpTo = [ ...this.shownHp ], this.hpAge = 1, this.floats = [], this.beats = [], 
        this.presenting = !1, this.hpReady = !0, this.fxKind = `mote`, this.cryFor(s.party[0]?.mon.speciesId), 
        this.cryFor(o.party[o.active]?.mon.speciesId, .28), r.length ? this.say(r, () => this.holdThenMenu()) : this.holdThenMenu();
    }
    cryFor(e, t = 0) {
        e && an(An(e, this.db.speciesById.get(e)?.types ?? []).cry, t, e);
    }
    holdThenMenu() {
        this.beatHold = y1, this.presenting = !0, this.render();
    }
    beginCage(e) {
        if (this.catchLock || !this.battle || this.presenting || this.cageShow) return;
        let t = pi(this.battle, e, this.save?.items[e] ?? 0, this.db);
        if (t) {
            this.say([ t ]), this.render();
            return;
        }
        this.catchLock = !0, this.battleMenu = `main`;
        let n = this.battle.sides[1].party[this.battle.sides[1].active], r = n ? n.mon.hp / Math.max(1, n.stats.hp) : 1, i = Lg(this.battle, 1, this.db), a = this.battle.turn, o = this.battle.sides[0].party[this.battle.sides[0].active]?.mon.hp ?? 0, {events: s, needSwitch: c} = Fg(this.battle, {
            kind: `catch`,
            itemId: e
        }, i, this.db);
        if (!s.some(e => e.t === `consume`)) {
            this.catchLock = !1, this.battle.turn = a;
            let e = this.battle.sides[0].party[this.battle.sides[0].active];
            e && (e.mon.hp = o), this.say([ s.find(e => e.t === `text`)?.s ?? `這裡不能收服` ]), this.render();
            return;
        }
        for (let e of s) e.t === `consume` && this.save && Ds(this.save, e.itemId, -1);
        this.save && this.encounterId && oi(this.save, this.encounterId);
        let l = s.find(e => e.t === `catch`);
        this.needPlayerSwitch = c.includes(0), this.needAiSwitch = c.includes(1), this.cageShow = {
            started: this.timeMs,
            shakes: l && l.t === `catch` ? l.shakes : 0,
            ok: !!(l && l.t === `catch` && l.ok),
            events: s,
            needSwitch: c,
            failReason: ho(r),
            hpBefore: o
        }, this.presenting = !0, this.render();
    }
    cageFrame() {
        let e = this.cageShow;
        if (!e) return;
        let t = e => Jc(e, this.pace), n = t(900), r = t(500), i = t(300), a = t(450), o = t(300), s = t(700), c = this.timeMs - e.started, l = e.ok ? `收服成功！` : e.failReason;
        if (c < n) return {
            phase: `approach`,
            t: n ? c / n : 1,
            shake: 0,
            success: e.ok,
            reason: l
        };
        if (c -= n, c < r) return {
            phase: `drop`,
            t: r ? c / r : 1,
            shake: 0,
            success: e.ok,
            reason: l
        };
        c -= r;
        for (let t = 0; t < e.shakes; t++) {
            if (c < i) return {
                phase: `shake`,
                t: i ? c / i : 1,
                shake: t + 1,
                success: e.ok,
                reason: l
            };
            if (c -= i, c < a) return {
                phase: `hold`,
                t: a ? c / a : 1,
                shake: t + 1,
                success: e.ok,
                reason: l
            };
            c -= a;
        }
        return c < o ? {
            phase: `hold`,
            t: o ? c / o : 1,
            shake: e.shakes,
            success: e.ok,
            reason: l
        } : (c -= o, {
            phase: e.ok ? `success` : `fail`,
            t: s ? Math.min(1, c / s) : 1,
            shake: e.shakes,
            success: e.ok,
            reason: l
        });
    }
    cageDuration() {
        let e = this.cageShow;
        return e ? Jc(1400 + e.shakes * 750 + 300 + 700, this.pace) : 0;
    }
    stepCage() {
        let e = this.cageShow;
        if (!e) return;
        let t = this.cageFrame();
        if (t && t.phase !== this.cagePhase && (this.cagePhase = t.phase, (t.phase === `drop` || t.phase === `shake`) && _n()), 
        this.timeMs - e.started < this.cageDuration()) return;
        this.cageShow = null, e.ok ? (yn(), this.cryFor(this.battle?.sides[1].party[this.battle.sides[1].active]?.mon.speciesId)) : bn();
        let n = this.battle?.sides[0].party[this.battle.sides[0].active], r = [ ...e.events ].reverse().find(e => e.t === `hp` && e.side === 0), i = e.hpBefore, a = r && r.t === `hp` ? r.hp : n?.mon.hp ?? i;
        this.catchFailNote = !e.ok && n ? Wi({
            tool: this.db.itemById.get(this.catchAsk || `clip`)?.name ?? `收服工具`,
            left: this.save?.items[this.catchAsk || `clip`] ?? 0,
            triesLeft: Math.max(0, 3 - (this.battle?.catchTries ?? 0)),
            damage: Math.max(0, i - a),
            hp: a,
            max: n.stats.hp
        }) : [];
        let o = e.events.map(t => t.t === `text` && (t.s.includes(`收服了`) || t.s.includes(`掙脫`)) ? {
            t: `text`,
            s: e.ok ? `收服成功！` : [ e.failReason, ...this.catchFailNote ].join(` `)
        } : t);
        this.queueBeats(o);
    }
    startRhythm() {
        this.bondBeats = 0, this.beatHits = 0, this.beatAt = this.timeMs, this.battleMenu = `beat`, 
        this.rhythm = {
            started: this.timeMs,
            judged: 0,
            hits: 0,
            judge: ``,
            judgeUntil: 0,
            cued: -1,
            notes: []
        }, this.render();
    }
    rhythmFrame() {
        let e = this.rhythm;
        if (!e || this.battleMenu !== `beat`) return;
        let t = this.timeMs - e.started, n = 1400, r = this.rhythmReady ? `預備…` : `示範一拍`;
        this.rhythmReady && t > 500 && (r = `預備…　二`), this.rhythmReady && t > 950 && (r = `預備…　一！`);
        let i = e.judge && this.timeMs < e.judgeUntil ? Math.max(1, e.judged) : Math.min(3, e.judged + 1);
        this.rhythmReady && t >= n && (r = `第 ` + i + ` / 3 拍`);
        let a = t % 900, o = this.rhythmReady ? [ 0, 1, 2 ].map(e => {
            let r = n + e * 700, i = t - r, a = 1040 - Math.max(0, Math.min(1.15, i / 900)) * 400;
            return {
                x: a,
                hot: Math.abs(a - 640) < 42,
                trail: Math.max(0, Math.min(1, i / 900))
            };
        }).filter((r, i) => t >= n + i * 700 - 40 && i >= e.judged) : [ {
            x: 1040 - Math.max(0, Math.min(1.15, a / 900)) * 400,
            hot: Math.abs(1040 - Math.max(0, Math.min(1.15, a / 900)) * 400 - 640) < 42,
            trail: Math.max(0, Math.min(1, a / 900))
        } ];
        return {
            label: r,
            favor: e.hits / 3,
            judge: this.timeMs < e.judgeUntil ? e.judge : void 0,
            note: this.timeMs < e.judgeUntil && e.judge ? _o(e.judge) : void 0,
            orbs: o,
            beat: e.judged,
            targetX: 640
        };
    }
    stepRhythm() {
        let e = this.rhythm;
        if (!e || this.battleMenu !== `beat` || !this.rhythmReady) return;
        let t = this.timeMs - e.started, n = t < 500 ? 0 : t < 950 ? 1 : t < 1400 ? 2 : 3 + Math.min(2, Math.floor((t - 1400) / 700));
        n !== e.cued && (e.cued = n, xn()), e.judged >= 3 && t > 3780 && this.finishRhythm();
    }
    tapBeat() {
        let e = this.rhythm;
        if (this.battleMenu !== `beat` || !e || !this.rhythmReady || e.judged >= 3) return;
        let t = this.timeMs - e.started;
        if (t < 1400) return;
        let n = go(t, 1400 + e.judged * 700 + 900);
        e.judge = n, e.judgeUntil = this.timeMs + 420, e.notes.push({
            beat: e.judged + 1,
            judge: n
        }), (n === `perfect` || n === `good`) && (e.hits += 1), e.judged += 1, this.beatHits = e.hits, 
        this.bondBeats = e.judged, xn(), this.render();
    }
    finishRhythm() {
        if (this.catchLock || !this.rhythm) return;
        this.catchLock = !0;
        let e = this.rhythm.hits;
        this.catchNote = vo(this.rhythm.notes), this.rhythm = null, this.battle?.sides[0].party[this.battle.sides[0].active];
        let t = this.save?.reputationRank ?? 0, n = this.battle?.sides[1].party[this.battle.sides[1].active], r = n ? this.db.speciesById.get(n.mon.speciesId)?.catchPref?.food : ``, i = this.bondOffer === `food` && r ? ui(this.db, r) : void 0;
        this.battleMenu = `main`, this.localAct({
            kind: `bond`,
            offer: this.bondOffer,
            beats: e,
            reputation: t,
            foodId: i,
            cageMult: 1
        });
    }
    localAct(e) {
        if (!this.battle || this.lines.length || this.presenting) return;
        if (e.kind === `catch`) {
            if (this.catchPass) this.catchPass = !1; else if (this.catchLock) return;
            this.catchLock = !0;
        }
        let t = Lg(this.battle, 1, this.db), {events: n, needSwitch: r} = Fg(this.battle, e, t, this.db);
        for (let e of n) e.t === `consume` && this.save && Ds(this.save, e.itemId, -1);
        e.kind === `bond` && this.save && this.encounterId && n.some(e => e.t === `catch` || e.t === `consume`) && ci(this.save, this.encounterId), 
        this.needPlayerSwitch = r.includes(0), this.needAiSwitch = r.includes(1), this.battleMenu = `main`, 
        e.kind === `switch` ? this.cryFor(this.battle.sides[0].party[e.index]?.mon.speciesId) : e.kind !== `move` && Zt();
        let i = e.kind === `bond` ? n.map(e => e.t === `text` && e.s.includes(`還不想同行`) ? {
            t: `text`,
            s: this.catchNote || e.s
        } : e) : n;
        this.queueBeats(i);
    }
    afterBeat() {
        if (this.battle) {
            if (this.battle.outcome) this.finishLocal(); else if (this.catchLock = !1, this.needAiSwitch) {
                this.needAiSwitch = !1;
                let e = this.battle.sides[1].party.findIndex(e => e.mon.hp > 0), t = Ig(this.battle, 1, e, this.db);
                this.cryFor(this.battle.sides[1].party[e]?.mon.speciesId), this.resetActiveSlot(1), 
                this.queueBeats(t);
            } else this.needPlayerSwitch ? (this.mode = `switch`, this.battleMenu = `party`, 
            this.render()) : (this.mode = `battle`, this.maybeTypeHint(), this.render());
        }
    }
    onSwitch(e) {
        if (!this.battle) return;
        let t = this.battle.sides[0].party[e];
        if (!t || t.mon.hp <= 0) this.battleMenu = `party`, this.render(); else if (this.needPlayerSwitch) {
            let t = this.battle.sides[0].party[e];
            if (!t || t.mon.hp <= 0 || e === this.battle.sides[0].active) {
                this.mode = `switch`, this.battleMenu = `party`, this.render();
                return;
            }
            let n = Ig(this.battle, 0, e, this.db);
            this.needPlayerSwitch = !1, this.mode = `battle`, this.battleMenu = `main`, this.cryFor(t.mon.speciesId), 
            this.resetActiveSlot(0), this.queueBeats(n);
        } else this.localAct({
            kind: `switch`,
            index: e
        });
    }
    finishLocal() {
        let e = this.battle, t = this.save;
        if (!e || !t || !vi(this.settledBattles, this.battleId || `battle-` + e.turn)) return;
        let n = e.outcome, r = mi(n);
        for (let n of e.sides[0].party) {
            let e = t.party.find(e => e.uid === n.mon.uid);
            e && (e.hp = Math.max(0, n.mon.hp));
        }
        let i = [];
        if (n === `caught`) {
            let n = e.sides[1].party[0];
            if (this.lockedStarter(n.mon.speciesId)) i.push(`這隻萌伴這次不跟你走`); else if (!li(t, this.encounterId || ii(t.map, n.mon.speciesId, n.mon.uid), n.mon, this.db.rules.partySize)) i.push(`這隻萌伴已經同行了`); else {
                let e = !t.caught.includes(n.mon.speciesId);
                n.mon.hp = n.stats.hp;
                let r = t.party.filter(e => e.uid !== n.mon.uid).map(e => B(e, this.db) + `生命 ` + e.hp + `／` + Ur(e, this.db)).join(`、`) || `原隊伍維持戰鬥結束時的生命，沒有自動回滿`;
                this.mark(n.mon.speciesId, !0), Tf(t, n.mon.uid, this.region?.name ?? `旅途`), Df(t, t.map, n.mon.speciesId), 
                Ef(t, `首次同行`);
                let a = t.pendingOverflow ? `送往育幼所` : `加入隊伍`;
                t.pendingOverflow ? i.push(B(n.mon, this.db) + `已收服，隊伍已滿，請用手機聯絡育幼師`) : i.push(B(n.mon, this.db) + `加入了`), 
                i.push(`新收服的萌伴以滿生命加入。`), i.push(`新夥伴狀態：生命 ` + n.mon.hp + `／` + n.stats.hp + `。`), 
                i.push(`原隊伍生命維持戰鬥結束時的狀態，沒有自動回滿，也沒有升級回復。`), i.push(`原隊伍恢復結果：` + r + `。`), this.catchResult = {
                    uid: n.mon.uid,
                    speciesId: n.mon.speciesId,
                    level: n.mon.level,
                    hp: n.mon.hp,
                    maxHp: n.stats.hp,
                    dest: a,
                    first: e,
                    partyHp: r,
                    art: this.artUrl(n.mon.speciesId) ?? ``
                }, this.catchNick = ``, W_(t, `caught_wild`), this.noteSystem(`收服了` + B(n.mon, this.db)), 
                yn(), this.cryFor(n.mon.speciesId), this.persist();
            }
        }
        if (n === `win0` && this.noteSystem(`戰鬥勝利`), n === `win0` || n === `caught`) {
            for (let n of e.sides[0].party) {
                if (!n.participated) continue;
                let r = [ ...t.party, ...t.box, ...t.pendingOverflow ? [ t.pendingOverflow ] : [] ].find(e => e.uid === n.mon.uid);
                if (!r || r.isEgg) continue;
                let a = Do(r, e.sides[1].party.reduce((t, n) => t + (n.participated ? ko(n.mon, e.kind !== `wild`, this.db, r.level) : 0), 0), this.db);
                this.noteSkills(r, a, i);
                let o = this.db.personalityById.get(r.personalityId)?.affectionRate ?? 1;
                r.affection += Math.round(this.db.rules.affectionPerWin * o);
                for (let e of a.levels) i.push(B(r, this.db) + `升到 ` + e), this.noteSystem(B(r, this.db) + `升到 ` + e + ` 級`);
                if (a.levels.length) {
                    Sn(), this.cryFor(r.speciesId, .18);
                    let e = Hr(r, this.db, t.skills);
                    this.curtain = {
                        kind: `level`,
                        name: B(r, this.db),
                        lines: [ `等級 ` + r.level, `生命 ` + r.hp + `／` + e.hp, `攻擊 ` + e.patk, `防禦 ` + e.pdef, `速度 ` + e.spe ],
                        uid: r.uid,
                        started: this.timeMs,
                        cancel: !1
                    };
                }
                a.evolveTo && (this.pendingEvolve = {
                    uid: r.uid,
                    fromUrl: this.artUrl(r.speciesId),
                    toId: a.evolveTo
                });
            }
            if (e.kind === `wild` && (t.shells += this.db.rules.winShells), this.trainerId && !t.beaten.includes(this.trainerId)) {
                let e = this.db.trainerById.get(this.trainerId);
                if (t.beaten.push(this.trainerId), e) {
                    t.shells += e.rewardShells, i.push(...e.win), i.push(...g_(t, {
                        kind: `beat`,
                        id: this.trainerId
                    }, this.db)), i.push(...n1(t, this.trainerId)), e.rewardFlag && i.push(...g_(t, {
                        kind: `flag`,
                        id: e.rewardFlag
                    }, this.db));
                    let n = ks(t, this.trainerId, this.db);
                    if (n) {
                        i.push(`拿到了` + n);
                        let e = [ ...this.db.itemById.values() ].find(e => e.name === n);
                        e && this.showItemGain(e.id, `拿到了` + n);
                    }
                }
                this.trainerId === this.db.world.progression.finalTrainer && (i.push(this.db.world.progression.winText), 
                i.push(...g_(t, {
                    kind: `flag`,
                    id: this.db.world.progression.victoryFlag
                }, this.db)));
            }
        }
        if (n === `win1` || n === `forfeit0`) {
            let r = this.db.trainerById.get(this.trainerId), a = sd(t.map, this.db.places);
            if (n === `forfeit0`) {
                i.push(`你已認輸，戰鬥結束。`);
                let t = e.sides[0].party.filter(e => e.mon.hp > 0).map(e => B(e.mon, this.db));
                i.push(...gi({
                    aliveNames: t,
                    healName: a.name
                }).slice(1));
            } else {
                let t = e.sides[0].party[e.sides[0].active] ?? e.sides[0].party[0], n = e.sides[1].party[e.sides[1].active] ?? e.sides[1].party[0], o = t ? this.db.speciesById.get(t.mon.speciesId)?.types ?? [] : [], s = n ? this.db.speciesById.get(n.mon.speciesId)?.types ?? [] : [], c = o.some(e => Ia(e, s, this.db) < .95), l = od({
                    trainerName: r?.name ?? ``,
                    youLevel: t?.mon.level ?? 1,
                    foeLevel: n?.mon.level ?? 1,
                    typeWeak: c,
                    hpRatio: t && t.stats.hp > 0 ? t.mon.hp / t.stats.hp : 0
                });
                i.push(...r?.lose ?? [ `先回去休息` ]), i.push(..._i({
                    trainerName: r?.name ?? ``,
                    healName: a.name
                })), i.push(...l.lines), this.save && i.push(...Va(this.save)), i.push(`恢復之後，可以再去原處重新挑戰。`);
            }
            this.pendingDefeat = i, this.settleCard = null, this.defeatShow = {
                started: this.timeMs
            }, this.battle = null, this.mode = `world`, this.clearTravelPose(), this.render();
        } else {
            if (this.syncFollower(), this.catchLock = !1, this.trainerId = ``, this.persist(), 
            n === `fled` && !i.length && i.push(`順利脫身了。`), n === `win0` && !i.some(e => e.includes(`勝利`)) && i.unshift(`戰鬥勝利。`), 
            this.pace === `skip`) {
                let e = this.battleLog.length ? this.battleLog.slice(-6).join(`；`) : `本場沒有留下回合紀錄`;
                i.unshift(`結算摘要：` + e);
            }
            if (!this.curtain && this.pendingEvolve) {
                let e = this.db.speciesById.get(this.pendingEvolve.toId);
                this.curtain = {
                    kind: `evolve`,
                    name: e?.name ?? `新的樣子`,
                    lines: [],
                    fromUrl: this.pendingEvolve.fromUrl,
                    toUrl: e ? this.artUrl(e.id) : void 0,
                    uid: this.pendingEvolve.uid,
                    started: this.timeMs,
                    cancel: !1
                }, Cn(), this.cryFor(this.pendingEvolve.toId);
            }
            this.catchResult ? (this.heldNotes = i, this.battle = null, this.mode = `world`, 
            this.render()) : this.curtain || this.pendingEvolve ? (this.heldNotes = i, this.mode = `battle`, 
            this.render()) : (this.battle = null, this.hpReady = !1, this.clearAllMovementInput(), 
            this.mode = `world`, i.length ? (this.settleCard = {
                ...yi(r, i),
                open: !1
            }, this.evoUrl = ``, this.afterSkillNotes(), this.save && s1(this.save) && this.openEnding(), 
            this.render()) : (this.evoUrl = ``, this.afterSkillNotes(), this.save && s1(this.save) && this.openEnding()));
        }
    }
    closeCurtain(e) {
        if (!this.curtain && !this.pendingEvolve) return;
        if (this.curtain?.kind === `level` && this.pendingEvolve && !e) {
            this.findMon(this.pendingEvolve.uid);
            let e = this.db.speciesById.get(this.pendingEvolve.toId);
            this.curtain = {
                kind: `evolve`,
                name: e?.name ?? `新的樣子`,
                lines: [],
                fromUrl: this.pendingEvolve.fromUrl,
                toUrl: e ? this.artUrl(e.id) : void 0,
                uid: this.pendingEvolve.uid,
                started: this.timeMs,
                cancel: !1
            }, Cn(), this.cryFor(this.pendingEvolve?.toId), this.render();
            return;
        }
        if (this.curtain?.kind === `evolve` && !e && this.pendingEvolve) {
            let e = this.findMon(this.pendingEvolve.uid);
            e && Oo(e, this.db) && (this.mark(e.speciesId, !0), this.cryFor(e.speciesId, .05), 
            this.heldNotes.push(`進化成了` + B(e, this.db)), this.evoUrl = this.artUrl(e.speciesId) ?? ``);
        }
        this.curtain?.kind === `evolve` && e && this.heldNotes.push(`這次先不進化`), this.curtain = null, 
        this.pendingEvolve = null;
        let t = this.heldNotes;
        this.heldNotes = [], this.battle = null, this.hpReady = !1, this.clearAllMovementInput(), 
        this.mode = `world`, this.persist(), t.length ? (this.settleCard = {
            ...yi(mi(void 0), t),
            open: !1
        }, this.evoUrl = ``, this.afterSkillNotes(), this.render()) : this.afterSkillNotes();
    }
    heal() {
        if (this.save) {
            for (let e of this.save.party) e.isEgg || (e.hp = Ur(e, this.db));
            this.save.riding = !1;
        }
    }
    idleCompanion() {
        if (!this.save || !this.region || this.lines.length || this.mateAsk || this.scoutRows || this.timeMs - this.stoppedAt < 8e3 || this.timeMs - this.idleCueAt < 2e4) return;
        let e = this.followMon();
        !e || e.hp <= 0 || (this.idleCueAt = this.timeMs, this.followerHappy = .8, this.banner = `陪伴`, 
        this.bannerMs = 900);
    }
    noteTerrain() {
        let e = this.save, t = this.region, n = this.followMon();
        if (!e || !t || !n) return;
        let r = t.rows[e.y]?.[e.x] ?? `.`, i = Sf(n.speciesId, t.id, r);
        i && this.terrainSaid !== t.id + r && (this.terrainSaid = t.id + r, this.notice = i, 
        this.noticeMs = 1800);
    }
    mark(e, t) {
        this.save && (this.save.seen.includes(e) || this.save.seen.push(e), t && !this.save.caught.includes(e) && this.save.caught.push(e), 
        this.region && Df(this.save, this.region.id, e));
    }
    keep(e) {
        this.save && (this.save.party.filter(e => !e.isEgg).length < this.db.rules.partySize && this.save.party.length < this.db.rules.partySize ? this.save.party.push(e) : this.save.pendingOverflow = e);
    }
    pickWild(e) {
        let t = (this.region?.encounters.find(t => t.tile === e)?.table ?? []).filter(e => this.db.speciesById.get(e.speciesId)?.implemented && !this.lockedStarter(e.speciesId)), n = t.reduce((e, t) => e + t.weight, 0);
        if (!n) return null;
        let [r, i] = yo(this.rng, n);
        this.rng = i;
        for (let e of t) {
            if (r < e.weight) {
                let t;
                return [t, i] = yo(i, e.max - e.min + 1), this.rng = i, {
                    speciesId: e.speciesId,
                    level: e.min + t
                };
            }
            r -= e.weight;
        }
        return null;
    }
    hatch() {
        let e = this.save;
        if (e) {
            for (let t of [ ...e.party, ...e.box, ...e.pendingOverflow ? [ e.pendingOverflow ] : [] ]) t.isEgg && (t.hatchAtStep ?? 0) <= e.steps && (t.isEgg = !1, 
            Pr(e, this.db), t.hp = Ur(t, this.db), this.mark(t.speciesId, !0), this.say([ B(t, this.db) + `孵化了` ]));
            if (e.daycareEgg && (e.daycareEgg.hatchAtStep ?? 0) <= e.steps) {
                let t = e.daycareEgg;
                e.daycareEgg = void 0, t.isEgg = !1, t.hp = Ur(t, this.db), this.keep(t), this.mark(t.speciesId, !0), 
                this.say([ B(t, this.db) + `孵化了` ], () => {
                    e.pendingOverflow && this.openCourier();
                });
            }
        }
    }
    canRepick() {
        let e = this.save?.party[0];
        return !!this.save && this.save.party.length === 1 && !!e && !e.isEgg && e.level <= this.db.rules.partnerChangeMaxLevel;
    }
    activeMon() {
        let e = this.save?.party ?? [], t = Lo(e);
        if (t >= 0) return e[t];
    }
    findMon(e) {
        return this.save?.party.find(t => t.uid === e) ?? this.save?.box.find(t => t.uid === e) ?? (this.save?.pendingOverflow?.uid === e ? this.save.pendingOverflow : void 0);
    }
    setFollower(e) {
        this.save && Io(this.save, e) && (this.partySel = e, this.persist(), this.mode === `summary` && (this.mode = `party`), 
        this.render());
    }
    storeMon(e) {
        let t = this.activeSave();
        if (!t) return;
        if (this.zoneNet && this.serverSave) {
            this.zoneNet.send({
                op: `nursery`,
                kind: `store`,
                uid: e
            });
            return;
        }
        let n = wr(t, e, this.nurseryVisit && this.mode === `daycare`);
        n.ok ? (this.persistActive(), this.mode = `daycare`, this.render()) : this.say([ n.text ]);
    }
    unbox(e) {
        let t = this.activeSave();
        if (!t) return;
        if (this.zoneNet && this.serverSave) {
            this.zoneNet.send({
                op: `nursery`,
                kind: `take`,
                uid: e
            });
            return;
        }
        let n = Tr(t, e, this.nurseryVisit && this.mode === `daycare`, this.db.rules.partySize);
        n.ok ? (this.persistActive(), this.render()) : this.say([ n.text ]);
    }
    persistActive() {
        this.zoneNet && this.serverSave || this.persist();
    }
    payCourierNow() {
        let e = this.courierSave(), t = this.region;
        if (!e || !t || !this.courierPick) return;
        let n = vr(t);
        if (this.zoneNet && this.serverSave) {
            this.zoneNet.send({
                op: `courier`,
                uid: this.courierPick,
                release: !1
            });
            return;
        }
        let r = Dr(e, this.courierPick, n.fee.total, this.db.rules.partySize);
        r.ok ? (this.courierPick = ``, this.persist(), this.mode = `world`, this.say([ r.text ])) : this.say([ r.text ], () => this.openCourier());
    }
    releaseCourierNow() {
        let e = this.courierSave();
        if (!e) return;
        if (this.zoneNet && this.serverSave) {
            this.zoneNet.send({
                op: `courier`,
                release: !0
            });
            return;
        }
        let t = Or(e);
        this.courierAskRelease = !1, this.courierPick = ``, this.persist(), this.mode = `world`, 
        this.say([ t.text ]);
    }
    useOn(e, t) {
        let n = this.save, r = this.findMon(t);
        if (!n || !r) return;
        let i = this.db.itemById.get(e);
        if (i && (i.effect.heldDive || i.effect.statMod)) {
            r.heldItemId && Ds(n, r.heldItemId, 1), r.heldItemId = e, Ds(n, e, -1), this.bagPick = ``, 
            this.say([ B(r, this.db) + `帶上了` + i.name ]);
            return;
        }
        let a = Ts(r, e, this.db, this.rng);
        this.rng = a.seed, a.consumed && Ds(n, e, -1), a.flag && g_(n, {
            kind: `flag`,
            id: a.flag
        }, this.db), a.evolved && this.mark(r.speciesId, !0), (a.consumed || a.text.startsWith(`得到了`)) && this.showItemGain(e, a.text), 
        this.bagPick = ``, this.say([ a.text ]), this.persist();
    }
    parents=[];
    pickParent(e) {
        let t = this.save;
        if (!t) return;
        if (!this.nurseryVisit || this.mode !== `daycare`) {
            this.say([ lr ]);
            return;
        }
        if (this.parents.push(e), this.parents.length < 2) {
            this.say([ `再選一位` ]);
            return;
        }
        let [n, r] = this.parents;
        this.parents = [];
        let i = t.party.find(e => e.uid === n), a = t.party.find(e => e.uid === r);
        if (!i || !a || i.uid === a.uid) {
            this.say([ `要兩位不同的夥伴` ]);
            return;
        }
        if (t.party.length < 3) {
            this.say([ `隊伍至少留一位` ]);
            return;
        }
        let o = Rg(i, a, t.steps, t.items, this.db);
        if (!o.ok) {
            this.say([ o.reason ?? `現在不行` ]);
            return;
        }
        for (let e of o.items) Ds(t, e, -1);
        let s = zg(i, a, o, this.rng, t.steps, this.db);
        this.rng = s.seed, t.party = t.party.filter(e => e.uid !== i.uid && e.uid !== a.uid), 
        t.daycare = [ i, a ], t.follower = 0, t.riding = !1, s.success && s.egg ? (t.daycareEgg = s.egg, 
        this.say([ `育幼師開始照顧了` ])) : this.say([ `這次沒有成功，兩位去休息了` ]), this.persist();
    }
    takeBack(e) {
        let t = this.save;
        if (!t) return;
        if (!this.nurseryVisit || this.mode !== `daycare`) {
            this.say([ lr ]);
            return;
        }
        if (t.party.length >= this.db.rules.partySize) {
            this.say([ `隊伍滿了` ]);
            return;
        }
        let n = t.daycare.findIndex(t => t.uid === e);
        if (n < 0) return;
        let [r] = t.daycare.splice(n, 1);
        t.party.push(r), this.render();
    }
    toggleRide() {
        let e = this.save, t = this.followMon();
        if (!e || !t || this.rideMotion) return;
        const view=this.overlay47, lead=e.party[e.follower??0];
        if(view && Number(lead?.speciesId)===6){
            if(!this.ride006Available() || !view.toggle006 || view.land006?.()===false ||
                ['sea','underwater'].includes(view.arena52?.kind))return;
            if(view.toggle006()===false)return;
            this.mode='world';
            view.resume();
            return;
        }
        if (e.riding) {
            let t = this.region;
            if (!(t && ba(t, e.x, e.y, this.db.tiles))) {
                this.say([ `這裡不能下馬，請先走到可以站穩的地方` ]);
                return;
            }
            this.rideMotion = {
                kind: `dismount`,
                started: this.timeMs
            }, this.mode = `world`, this.say([ `準備下馬` ]);
            return;
        }
        let n = this.carryMountIndex();
        if(view && Number(e.party[n]?.speciesId)===6 && view.land006?.()===false)n=-1;
        if (n < 0) {
            this.say([ ta ]), this.skillAsk = !0, this.mode = `world`, this.render();
            return;
        }
        e.follower !== n && (e.follower = n, this.syncFollower(), this.resetFollow());
        let r = this.followMon(), i = da(r, this.db, e.flags, !0);
        !r || !i.ok || !ra(this.db.speciesById.get(r.speciesId)) ? this.say([ i.reason ?? `目前沒有可載人的中大型夥伴，請改用小型夥伴尋寶／採集／偵查` ]) : (this.rideMotion = {
            kind: `mount`,
            started: this.timeMs
        }, this.mode = `world`, this.say([ `靠近坐騎，準備跨坐` ]));
    }
    async hostRoom() {
        if (!this.token) {
            this.say([ `請先從標題進入連線` ]);
            return;
        }
        let e = [ ...this.ui.panel.querySelectorAll(`input[name=ban]`) ].filter(e => e instanceof HTMLInputElement && e.checked);
        try {
            let t = await (await fetch(v_() + `/api/rooms`, {
                method: `POST`,
                headers: {
                    "content-type": `application/json`,
                    authorization: `Bearer ` + this.token
                },
                body: JSON.stringify({
                    bannedTierIds: e.map(e => e.value)
                })
            })).json();
            if (!t.code) {
                this.say([ t.error ?? `開不了房間` ]);
                return;
            }
            this.connect(t.code);
        } catch {
            this.say([ `連線伺服器沒有開` ]);
        }
    }
    joinRoom() {
        let e = this.ui.panel.querySelector(`#code`), t = e instanceof HTMLInputElement ? e.value.trim().toUpperCase() : ``;
        t.length < 4 ? this.say([ `代碼要四碼` ]) : this.connect(t);
    }
    connect(e) {
        this.token ? (this.net?.close(), this.expTaken = !1, this.logSeen = 0, this.cueSeen = 0, 
        this.clips = {
            0: null,
            1: null
        }, this.queues = {
            0: [],
            1: []
        }, this.fx = _g(), this.roomCode = e, this.fightOn = `room`, this.net = new C_(x_(e, this.token), e => this.onNet(e), () => {
            this.mode === `online` && this.fightOn === `room` && this.say([ `房間連線中斷` ]);
        }, y_(this.token)), this.mode = `online`, this.render()) : this.say([ `請先從標題進入連線` ]);
    }
    onNet(e) {
        if (!e || typeof e != `object`) return;
        let t = e;
        if (t.op === `error`) {
            this.say([ typeof t.text == `string` ? t.text : `發生問題` ]);
            return;
        }
        if (t.op !== `state` || typeof t.code != `string` || typeof t.phase != `string`) return;
        let n = e, r = n.log.slice(this.logSeen);
        if (this.logSeen = n.log.length, n.cueSeq !== this.cueSeen) {
            this.cueSeen = n.cueSeq;
            for (let e of n.cues) this.playCue(e.who === `you` ? 0 : 1, e);
        }
        if (this.remote = n, this.applyHp(n), this.noteRemoteHp(n.you?.members[n.you.active]?.hp, n.foe?.members[n.foe.active]?.hp), 
        n.phase === `end` && n.winner === `you` && !this.expTaken) {
            if (this.expTaken = !0, this.token) this.claimRoom(); else if (this.save) {
                let e = this.save.party.find(e => !e.isEgg && e.hp > 0);
                if (e) {
                    let t = Do(e, n.exp, this.db), r = [];
                    this.noteSkills(e, t, r), r.length && this.say(r, () => this.afterSkillNotes()), 
                    t.levels.length && (Sn(), this.cryFor(e.speciesId, .18)), t.evolveTo && Oo(e, this.db) && this.cryFor(e.speciesId, .05);
                }
                this.persist();
            }
        }
        r.length ? this.say(r, () => this.afterSkillNotes()) : this.afterSkillNotes();
    }
    noteRemoteHp(e, t) {
        if (e === void 0 || t === void 0) return;
        if (!this.hpReady) {
            this.shownHp = [ e, t ], this.hpFrom = [ e, t ], this.hpTo = [ e, t ], this.hpAge = 1, 
            this.hpReady = !0, this.battleFade = 1, this.floats = [];
            return;
        }
        if (e === this.hpTo[0] && t === this.hpTo[1]) return;
        let n = Math.round(this.shownHp[0] - e), r = Math.round(this.shownHp[1] - t);
        n > 0 && this.floats.push({
            side: 0,
            amount: n,
            born: this.timeMs
        }), r > 0 && this.floats.push({
            side: 1,
            amount: r,
            born: this.timeMs
        }), this.hpFrom = [ ...this.shownHp ], this.hpTo = [ e, t ], this.hpAge = 0;
    }
    applyHp(e) {
        e.you?.members.forEach((e, t) => {
            let n = this.save?.party.filter(e => !e.isEgg)[t];
            n && n.speciesId === e.speciesId && (n.hp = e.hp);
        });
    }
    hangup() {
        this.net?.close(), this.net = null, this.remote = null, this.fightOn = null, this.hpReady = !1, 
        this.battleMenu = `main`, this.roomCode = ``, this.zoneNet ? (this.zoneNet.send({
            op: `idle`
        }), this.mode = `networld`, this.render()) : (this.mode = this.save ? `world` : `title`, 
        this.render());
    }
    sendPhoneDraft() {
        let e = this.activeSave(), t = ro(this.phoneChat), n = this.phoneQuote(), r = this.ui.panel.querySelector(`#phone-text`), i = (r instanceof HTMLInputElement ? r.value : this.phoneDraft).trim();
        e && t && n && i && (e.phoneLines = fo(this.phoneLines(), t, i, Date.now(), n).lines, 
        this.phoneDraft = ``, this.persistActive(), this.render(), requestAnimationFrame(() => {
            let e = this.ui.panel.querySelector(`#phone-text`);
            e instanceof HTMLInputElement && e.focus();
            let t = this.ui.panel.querySelector(`.phonelog`);
            t && (t.scrollTop = t.scrollHeight);
        }));
    }
    persist() {
        if (this.v44Browsing || !this.save || this.mode==='online-plan'||this.exploring45) return;
        this.save.dir = this.dir;
        for (let [e, t] of Object.entries(this.save.items)) t > 0 && !this.save.flags.includes(`seen-item:` + e) && this.save.flags.push(`seen-item:` + e);
        let e = z_(this.save);
        e.ok ? this.saveFault = `` : (this.saveFault = e.reason === `stale` ? `另一個分頁已寫入較新進度，這次沒有覆蓋` : `存檔失敗，請再試一次`, 
        this.notice = this.saveFault, this.noticeMs = 2400);
    }
    clearAllMovementInput() {
        this.moveInput.clearAll(), this.runHeld = !1;
    }
    clearTravelPose() {
        this.clearAllMovementInput(), this.runLock = !1, this.walkAge = this.walkSpan, this.viewX = this.save?.x ?? this.viewX, 
        this.viewY = this.save?.y ?? this.viewY;
    }
    enterBackground() {
        this.paused = !0, this.clearAllMovementInput(), this.persist(), sn();
    }
    leaveBackground() {
        this.paused && (this.paused = !1, this.resumed = !0, this.lastTs = 0, this.moveInput.releaseLock(), 
        this.restoreWorldFocus(), cn());
    }
    onCanvas(e) {
        if(this.exploring45)return;
        if ((this.mode === `battle` || this.mode === `switch`) && this.battle && !this.lines.length) {
            let t = this.ui.canvas.getBoundingClientRect(), n = (e.clientX - t.left) / t.width * this.ui.canvas.width, r = (e.clientY - t.top) / t.height * this.ui.canvas.height;
            Fh(this.ui.canvas, n, r) && (this.starNote = `星級`, this.render());
            return;
        }
        if (this.mode !== `world` || !this.region || !this.save || this.lines.length) return;
        let t = this.ui.canvas.getBoundingClientRect(), n = (e.clientX - t.left) / t.width * this.ui.canvas.width, r = (e.clientY - t.top) / t.height * this.ui.canvas.height, i = this.tileSize(), a = Math.floor((n + this.camX) / i), o = Math.floor((r + this.camY) / i), s = this.region.npcs.find(e => e.x === a && e.y === o);
        if (s && Math.max(Math.abs(s.x - this.save.x), Math.abs(s.y - this.save.y)) <= 1) {
            let e = Gf(this.region, this.save.x, this.save.y, this.dir, this.db.tiles);
            if (e?.kind === `npc` && e.npc.id === s.id) {
                this.dir = Ma(this.save.x, this.save.y, s.x, s.y), this.talk(s);
                return;
            }
        }
        let c = this.followMon();
        if (c) {
            let e = this.tileSize(), t = this.followX * e - this.camX + e / 2, i = this.followY * e - this.camY + e * .55;
            Math.hypot(n - t, r - i) < e * .72 && this.greetFollower(c.speciesId);
        }
    }
    onKey(e, t) {
        if(this.exploring45||document.querySelector('dialog.peer46[open]'))return;
        if (this.rebind && t) {
            e.preventDefault();
            let t = $h(this.binds, this.rebind, e.code);
            this.binds = t.binds, Qh(localStorage, this.binds), this.keyNote = t.swapped ? `按鍵已對調，避免重複` : ``, 
            this.rebind = null, this.device = `keyboard`, this.render();
            return;
        }
        if (this.loadGate !== `off`) return;
        let n = document.activeElement;
        if (n instanceof HTMLInputElement || Uc(n instanceof HTMLElement ? n.id : ``)) {
            n instanceof HTMLInputElement && tu(n.id) && t && e.key === `Escape` && (e.preventDefault(), 
            n.blur()), t && e.key === `Enter` && this.mode === `name` && this.onAct(`name-ok`, ``), 
            t && e.key === `Enter` && this.mode === `online` && this.onAct(`join`, ``), t && e.key === `Enter` && this.mode === `networld` && n instanceof HTMLInputElement && n.id === `chat` && this.onAct(`chat-zone`, ``), 
            t && e.key === `Enter` && this.mode === `phone` && n instanceof HTMLInputElement && n.id === `phone-text` && this.onAct(`phone-send`, ``), 
            t && e.key === `Enter` && n instanceof HTMLInputElement && n.id === `catch-nick` && this.onAct(`catch-name`, ``);
            return;
        }
        if (ng(this.binds, `run`, e.code)) {
            e.preventDefault(), this.runHeld = t, t && (this.device = `keyboard`), this.paintRunBtn();
            return;
        }
        let r = rg(this.binds, e.code);
        if (r) e.preventDefault(), t ? (this.mode === `world` || this.mode === `networld`) && !this.lines.length ? this.moveInput.press(r, `key`) : (r === `up` || r === `down`) && this.moveCursor(r === `up` ? -1 : 1) : this.moveInput.release(r, `key`), 
        t && (this.device = `keyboard`); else if (t) {
            if (ng(this.binds, `confirm`, e.code) || ng(this.binds, `interact`, e.code)) e.preventDefault(), 
            this.device = `keyboard`, this.confirm(); else if (ng(this.binds, `menu`, e.code) || ng(this.binds, `back`, e.code)) {
                if (e.preventDefault(), this.device = `keyboard`, !t) {
                    this.backLock = !1;
                    return;
                }
                if (this.backLock) return;
                this.backLock = !0, this.goBack(ng(this.binds, `menu`, e.code));
            } else if (ng(this.binds, `ride`, e.code)) e.preventDefault(), this.device = `keyboard`, 
            this.mode === `world` && !this.lines.length && this.toggleRide(); else if (ng(this.binds, `skill`, e.code)) e.preventDefault(), 
            this.device = `keyboard`, this.mode === `world` && !this.lines.length && (this.skillAsk = !0, 
            this.render()); else for (let t = 1; t <= 6; t++) {
                let n = `slot` + t;
                if (ng(this.binds, n, e.code)) {
                    e.preventDefault(), this.device = `keyboard`, this.pressSlot(t - 1);
                    return;
                }
            }
        }
    }
    confirm() {
        this.curtain ? this.closeCurtain(!1) : this.battleMenu === `beat` ? this.tapBeat() : this.lines.length ? this.advance() : this.mode === `world` ? this.interact() : this.mode === `networld` ? this.zoneNet?.send({
            op: `talk`
        }) : this.mode === `name` ? this.onAct(`name-ok`, ``) : this.activateCursor();
    }
    goBack(e) {
        if(this.mode==='name')return this.onAct('single');
        if(this.mode==='hero')return this.onAct('close');
        this.clearAllMovementInput(), this.rebind ? (this.rebind = null, this.render()) : (this.mode === `world` || this.mode === `networld`) && this.lines.length ? this.advance() : this.mode === `courier` || this.courierSave()?.pendingOverflow ? this.openCourier() : (this.mode !== `networld` || this.lines.length) && (this.mode === `world` && this.challengeAsk && !this.lines.length ? (this.challengeAsk = ``, 
        this.trainerId = ``, this.render()) : this.mode === `world` && this.mineAsk && !this.lines.length ? (this.mineAsk = !1, 
        this.mineExit = null, this.render()) : this.mode === `dex` && this.dexDetailOpen && this.touchUi() ? (this.dexDetailOpen = !1, 
        this.render()) : this.mode === `world` && !this.lines.length ? e && (this.mode = `menu`, 
        this.render()) : this.curtain ? this.closeCurtain(this.curtain.kind === `evolve`) : (this.mode === `battle` || this.mode === `switch`) && this.battleMenu !== `main` && !this.needPlayerSwitch ? (Qt(), 
        this.battleMenu = `main`, this.render()) : this.mode === `online` && this.battleMenu !== `main` && this.remote?.phase === `choose` && !this.remote.mustSwitch ? (this.battleMenu = `main`, 
        this.render()) : this.mode === `online` && this.zoneNet && !this.remote ? (this.mode = `networld`, 
        this.render()) : this.mode === `single` || this.mode === `online-plan` ? (this.mode = `title`, 
        this.render()) : !this.battle && this.mode !== `title` && this.mode !== `quiz` && this.mode !== `pick` && this.mode !== `name` && this.mode !== `networld` && this.mode !== `online` && (this.mode = `world`, 
        this.lines = [], this.after = null, this.turnGate = ma(this.dir), this.moveInput.releaseLock(), 
        this.restoreWorldFocus(), this.render()));
    }
    pressSlot(e) {
        if (!this.lines.length) {
            if (this.mode === `battle` && this.battle && this.battleMenu === `main`) {
                let t = this.battle.sides[0].party[this.battle.sides[0].active].mon.moves[e];
                t && this.localAct({
                    kind: `move`,
                    moveId: t
                });
            } else if (this.mode === `online` && this.remote?.phase === `choose` && !this.remote.mustSwitch && this.battleMenu === `main`) {
                let t = this.remote.moves[e]?.id;
                t && this.net?.send({
                    op: `action`,
                    action: {
                        kind: `move`,
                        moveId: t
                    }
                });
            } else if (this.mode === `world` && this.save) {
                let t = [ `party`, `bag`, `dex`, `settings`, `menu` ][e];
                if (!t) return;
                t === `dex` ? this.openDex() : (this.mode = t === `party` ? `party` : t === `bag` ? `bag` : t === `settings` ? `settings` : `menu`, 
                this.lines = [], this.render());
            }
        }
    }
    useHot(e) {
        let t = this.activeMon(), n = this.db.itemById.get(e);
        t && n && (n.effect.healHp || n.effect.healPercent || n.effect.fullHeal || n.effect.cureStatus ? this.useOn(e, t.uid) : (this.bagPick = e, 
        this.mode = `party`, this.say([ `要給誰？` ])));
    }
    buttons() {
        return [ ...this.ui.panel.querySelectorAll(`button`) ];
    }
    markCursor() {
        let e = this.buttons();
        this.cursor >= e.length && (this.cursor = 0), e.forEach((t, n) => t.classList.toggle(`focus`, n === this.cursor && e.length > 0));
    }
    moveCursor(e) {
        let t = this.buttons();
        t.length && (this.cursor = (this.cursor + e + t.length) % t.length, this.markCursor(), bantuCombat44.revealControl(this.ui,t[this.cursor]));
    }
    activateCursor() {
        let e = this.buttons()[this.cursor];
        e ? e.click() : this.mode === `world` && this.interact();
    }
    pollPads() {
        let e = typeof navigator > `u` ? [] : [ ...navigator.getGamepads?.() ?? [] ].filter(e => !!e);
        if (!e.length) {
            this.moveInput.setPad([]);
            return;
        }
        let t = e[0], n = {
            buttons: t.buttons.map(e => e.pressed),
            axes: [ t.axes[0] ?? 0, t.axes[1] ?? 0 ]
        }, r = ag(this.prevPad, n);
        this.prevPad = n, this.moveInput.setPad(r.held), r.pressed.length && (this.device = ig(t.id), 
        (this.mode !== `world` && this.mode !== `networld` || this.lines.length) && (r.pressed.includes(`up`) && this.moveCursor(-1), 
        r.pressed.includes(`down`) && this.moveCursor(1)), r.pressed.includes(`confirm`) && this.confirm(), 
        r.pressed.includes(`back`) && this.goBack(!1), r.pressed.includes(`menu`) && this.goBack(!0));
    }
    promptText() {
        return this.noticeMs > 0 && this.notice ? this.notice : (this.mode === `world` || this.mode === `networld`) && !this.lines.length ? this.touchUi() ? `方向鍵移動　點互動` : `方向鍵移動　` + Y(`interact`, this.binds) + `交談` : this.mode === `battle` || this.mode === `online` && this.remote && this.remote.phase !== `lobby` ? `選擇行動` : this.touchUi() ? `點確認前進　點返回關閉` : Y(`confirm`, this.binds) + `確認　` + Y(`back`, this.binds) + `返回`;
    }
    foldTrackIfDue() {
        this.mode !== `world` || this.lines.length || !this.trackSeen || this.trackFold || (this.trackShownAt <= 0 ? this.trackShownAt = this.timeMs : this.timeMs - this.trackShownAt <= 2200 || (this.trackFold = !0, 
        Ka(!0), this.paintHud()));
    }
    paintHud() {
        let e = this.mode === `world` && !this.lines.length && !!this.save, t = this.mode === `networld` && !this.lines.length;
        if (e && this.save) {
            this.ui.hotbar.hidden = !1;
            let e = this.touchUi();
            this.ui.hotbar.innerHTML = travelBar(_c.map((t, n) => `<button data-act="${t.act}">${Gd(t.label, Q(t.key || Y(`slot` + (n + 1), this.binds)), e)}</button>`).join(``));
        } else t ? (this.ui.hotbar.hidden = !1, this.ui.hotbar.innerHTML = `<button data-act="challenge-near">挑戰附近</button><button data-act="queue-join">隨機對戰</button><button data-act="leave-net">離開</button>`) : (this.ui.hotbar.hidden = !0, 
        this.ui.hotbar.innerHTML = ``);
        this.ui.party.innerHTML = this.partyHud(), this.syncPartyDodge(), this.questTrack && this.save && Z(this.save, this.questTrack) === `已完成` && (this.questTrack = ``);
        let n = l_(this.save), r = U_(this.save), i = n ? `${n.name}。${n.goal}　${n.place}　${n.person}　${n.nav}` : r, a = !this.challengeAsk && !this.mineAsk && !this.catchResult && !this.skillAsk && Wd(this.mode, this.lines.length > 0, i);
        if (this.ui.prompt.classList.toggle(`tracking`, a), this.ui.prompt.hidden = Ud(this.mode, this.lines.length > 0) || !!this.catchResult || this.skillAsk || !!this.mateAsk || !!this.scoutRows, 
        a && n) {
            this.trackSeen ? this.trackFold || (this.trackShownAt <= 0 ? this.trackShownAt = this.timeMs : this.timeMs - this.trackShownAt > 2200 && (this.trackFold = !0, 
            Ka(!0))) : (this.trackSeen = !0, this.trackShownAt = this.timeMs, Ja(), this.trackFold = !1, 
            Ka(!1));
            let e = Wa(n.goal, n.place, n.person), t = this.region?.npcs.some(e => e.x >= 22 && Math.abs(e.x - this.save.x) + Math.abs(e.y - this.save.y) <= 3);
            this.ui.prompt.classList.toggle(`dodge`, !!t), this.ui.prompt.innerHTML = `<button data-act="track-fold">${this.trackFold ? `展開提示` : `收合提示`}</button><strong>${Q(e)}</strong>${this.trackFold || t ? `` : `<p>${Q(n.goal)}</p>`}`;
        } else this.guideOffer && this.mode === `world` && !this.lines.length ? (this.ui.prompt.hidden = !1, 
        this.ui.prompt.innerHTML = `<p>新手教學改為可選閱讀。</p><button data-act="guide-open">閱讀教學</button><button data-act="guide-skip">先去走走</button>`) : this.ui.prompt.textContent = this.promptText();
        this.skillMotion && this.mode === `world` && (this.ui.prompt.hidden = !1, this.ui.prompt.innerHTML = `<p>夥伴正在探索。</p><button data-act="skill-skip">略過演出</button>`), 
        this.paintRunBtn();
        let o = document.querySelector(`#phoneopen`), s = document.querySelector(`#phonefab`), c = document.querySelector(`#dexopen`), l = Hd(e || t), u = !!this.save && this.mode !== `online-plan` && this.mode !== `title` && this.mode !== `single` && this.mode !== `name` && this.mode !== `quiz` && this.mode !== `opening` && this.mode !== `pick` && this.mode !== `battle` && this.mode !== `switch`;
        o instanceof HTMLElement && (o.hidden = !u || !l.topPhone), s instanceof HTMLElement && (s.hidden = !l.phoneFab), 
        c instanceof HTMLElement && (c.hidden = !l.topDex || !this.save || this.mode === `title` || this.mode === `battle` || this.mode === `switch`), 
        this.paintSpeedDock();
    }
    paintSpeedDock() {
        let e = document.querySelector(`#speeddock`);
        if (!(e instanceof HTMLElement)) return;
        let t = (this.mode === `battle` || this.mode === `switch` || this.mode === `online`) && !this.lines.length;
        if (e.hidden = !t, !t) {
            e.innerHTML = ``;
            return;
        }
        let n = (e, t) => `<button class="${this.pace === e ? `on` : ``}" data-act="pace" data-arg="${e}">${t}</button>`, r = Nt() ? `取消靜音` : `一鍵靜音`;
        e.innerHTML = `<span>演出速度</span>${n(`normal`, `正常`)}${n(`fast`, `兩倍速`)}${n(`skip`, `跳過動畫`)}<button data-act="battle-mute">${r}</button>`;
    }
    maybeTypeHint() {
        if (this.typeHintShown || !this.battle) return;
        let e = this.battle.sides[0].party[this.battle.sides[0].active], t = this.battle.sides[1].party[this.battle.sides[1].active];
        if (!e || !t) return;
        let n = this.db.speciesById.get(e.mon.speciesId)?.types ?? [], r = this.db.speciesById.get(t.mon.speciesId)?.types ?? [], i = e.mon.moves.some(e => {
            let t = this.db.moveById.get(e);
            return !!t && t.power > 0 && Ia(t.type, r, this.db) > 1.05;
        }), a = n.some(e => Ia(e, r, this.db) < .95) || e.mon.moves.every(e => {
            let t = this.db.moveById.get(e);
            return !t || t.power <= 0 || Ia(t.type, r, this.db) < .95;
        });
        if (this.save && !this.save.flags.includes(`type_lesson_seen`) && (i || a)) {
            this.save.flags.push(`type_lesson_seen`);
            let e = this.db.typeById.get(n[0] ?? ``)?.name ?? `目前屬性`, t = this.db.typeById.get(r[0] ?? ``)?.name ?? `對方屬性`;
            this.typeLesson = za(e, t, i && !a), this.persist(), this.say([ this.typeLesson, `這句說明可以略過，之後也能在手帖回看。` ]);
            return;
        }
        let o = this.db.types.filter(e => Ia(e.id, r, this.db) > 1.05).map(e => e.name), s = rd({
            mineTypes: n,
            foeTypes: r,
            mineTypeNames: n.map(e => this.db.typeById.get(e)?.name ?? ``),
            foeTypeNames: r.map(e => this.db.typeById.get(e)?.name ?? ``),
            goodNames: o,
            weak: a
        });
        s.length && (this.typeHintShown = !0, this.say(s));
    }
    syncPartyDodge() {
        let e = this.ui.party;
        if (!e || this.mode !== `world` || !this.save || !this.region) {
            e?.classList.remove(`compact`);
            return;
        }
        let t = this.tileSize(), n = e.getBoundingClientRect(), r = this.ui.canvas.getBoundingClientRect(), i = r.width > 0 ? this.ui.canvas.width / r.width : 1, a = r.height > 0 ? this.ui.canvas.height / r.height : 1, o = {
            railX: (n.left - r.left) * i,
            railY: (n.top - r.top) * a,
            railW: n.width * i,
            railH: n.height * a
        }, s = this.viewX * t - this.camX, c = this.viewY * t - this.camY - t * .9, l = Gf(this.region, Math.round(this.save.x), Math.round(this.save.y), this.dir, this.db.tiles), u = l?.kind === `npc` ? l.npc : l?.kind === `sign` ? l.sign : l?.kind === `exit` ? l.exit : null, d = u?.x ?? this.save.x, f = u?.y ?? this.save.y, p = Math.max(88, t * 2.4), m = {
            railX: o.railX - p,
            railY: o.railY - p,
            railW: o.railW + p * 2,
            railH: o.railH + p * 2
        }, h = xi({
            heroX: s,
            heroY: c,
            heroW: t * .9,
            heroH: t * 1.9,
            ...m
        }), g = xi({
            heroX: d * t - this.camX,
            heroY: f * t - this.camY - t * .9,
            heroW: t,
            heroH: t * 1.9,
            ...m
        }), _ = this.region.id === `field-route` && this.save.x <= 7 && this.save.y <= 7;
        e.classList.toggle(`compact`, h || g || _);
    }
    partyHud() {
        if (this.mode === `title` || this.mode === `single` || this.mode === `name` || this.mode === `quiz` || this.mode === `opening` || this.mode === `pick` || this.mode === `online-plan` || this.mode === `guide` || this.mode === `talk` || this.mode === `courier`) return ``;
        if ((this.mode === `battle` || this.mode === `switch`) && this.battle) {
            let e = this.mode === `switch` || this.needPlayerSwitch ? `switch` : `battle-party`;
            return this.battle.sides[0].party.map((t, n) => {
                if (n === this.battle.sides[0].active) return ``;
                let r = t.mon.hp, i = Bo({
                    ...t.mon,
                    hp: r
                }), a = n === 0 ? `首發` : `隊友`;
                return this.partyButton(e, String(n), B(t.mon, this.db), t.mon.level, r, t.stats.hp, a, i);
            }).join(``);
        }
        if (this.mode === `online` && this.remote?.you) {
            let e = this.remote.mustSwitch ? `rswitch` : `battle-party`;
            return this.remote.you.members.map((t, n) => this.partyButton(e, String(n), t.name, t.level, t.hp, t.max)).join(``);
        }
        if (this.mode === `networld` && this.serverSave) return this.serverSave.party.map(e => this.partyButton(`noop`, e.uid, e.isEgg ? `蛋` : B(e, this.db), e.level, e.isEgg ? 0 : e.hp, e.isEgg ? 1 : Ur(e, this.db))).join(``);
        if (!this.save) return ``;
        let e = zo(this.save.party, this.save.follower);
        return this.save.party.map((t, n) => {
            let r = t.isEgg ? `` : Bo(t, n === e && t.hp <= 0), i = n === 0 ? `首發中` : n === e ? `出戰中` : ``;
            return this.partyButton(`mon`, t.uid, t.isEgg ? `蛋` : B(t, this.db), t.level, t.isEgg ? 0 : t.hp, t.isEgg ? 1 : Ur(t, this.db), i, r, t.isEgg ? `` : this.artUrl(t.speciesId) ?? ``);
        }).join(``);
    }
    partyButton(e, t, n, r, i, a, o = ``, s = ``, c = ``) {
        let l = a > 0 ? Math.max(0, Math.min(1, i / a)) : 0, u = l < .25 ? `#c44536` : l < .5 ? `#e2b143` : `#3f8f4e`, d = o ? `<em class="leadmark">${Q(o)}</em>` : ``, f = c ? `<img class="partyface" ${C45.attr(c)} alt="">` : ``, p = s ? `　${s}` : ``, m = a > 0 && s !== `` ? `　${Math.max(0, Math.round(i))}／${Math.round(a)}` : ``;
        return `<button data-act="${Q(e)}" data-arg="${Q(t)}">${d}${f}<span>${Q(n)}　等級 ${r}${p}${m}</span><span class="hp"><i style="width:${Math.round(l * 100)}%;background:${u}"></i></span></button>`;
    }
    artUrl(e) {
        let t = this.db.speciesById.get(e)?.present?.art;
        return t?.kind === `image` ? t.url : void 0;
    }
    idlePose() {
        return pg(cg, `idle`, this.timeMs / 3400 * 1.2);
    }
    poseFor(e) {
        let t = this.clips[e], n = this.battle?.sides[e].party[this.battle.sides[e].active], r = `idle`, i = this.timeMs / 3400 * 1.2;
        if (t && !(t.name === `faint` && (n?.mon.hp ?? 0) > 0)) {
            let e = (this.timeMs - t.start) / 1e3, n = mg(cg, t.name);
            (t.name === `faint` || hg(cg, t.name) || e < n) && (r = t.name, i = e);
        }
        return {
            pose: pg(cg, r, i),
            alpha: r === `faint` ? Math.max(.15, 1 - i / .7) : 1
        };
    }
    resetActiveSlot(e) {
        let t = this.battle?.sides[e].party[this.battle.sides[e].active];
        t && (this.clips[e] = null, this.queues[e] = [], this.shownHp[e] = t.mon.hp, this.hpFrom[e] = t.mon.hp, 
        this.hpTo[e] = t.mon.hp, this.hpAge = 1, this.lungeSide = null, this.hitSide = null, 
        this.lungeAge = 0, this.hitAge = 0);
    }
    settleBattleSlot() {
        if (this.battle && !this.presenting) for (let e of [ 0, 1 ]) {
            let t = this.battle.sides[e].party[this.battle.sides[e].active];
            !t || t.mon.hp <= 0 || (this.clips[e]?.name === `faint` && (this.clips[e] = null), 
            this.shownHp[e] !== t.mon.hp && this.hpAge >= 1 && (this.shownHp[e] = t.mon.hp, 
            this.hpFrom[e] = t.mon.hp, this.hpTo[e] = t.mon.hp));
        }
    }
    actor(e, t, n, r, i, a, o, s) {
        let c = this.poseFor(e), l = !!this.clips[e] || this.queues[e].length > 0, u = this.db.speciesById.get(t), d = this.db.typeById.get(u?.types[0] ?? ``);
        return {
            spec: u?.sprite,
            imageUrl: this.artUrl(t),
            speciesId: t,
            types: u?.types ?? [],
            bodyArchetype: u?.bodyArchetype,
            traitProfile: u?.traitProfile,
            name: n,
            level: r,
            hp: i,
            max: a,
            fainted: o,
            show: !o || l,
            pose: c.pose,
            alpha: o ? c.alpha : 1,
            typeColor: d?.color,
            typeName: u?.types.map(e => this.db.typeById.get(e)?.name ?? ``).filter(Boolean).join(`、`),
            stars: u?.stage ?? 1,
            exp: s,
            expNext: s === void 0 ? void 0 : Eo(r, this.db)
        };
    }
    lockedStarter(e) {
        let t = this.db.quiz.candidates.map(e => e.speciesId);
        if (!t.includes(e) || !this.save) return !1;
        let n = this.save.party[0]?.speciesId ?? this.save.caught.find(e => t.includes(e));
        return n !== void 0 && e !== n;
    }
    playEvents(e) {
        for (let t of e) t.t === `show` && this.playCue(t.side, {
            moveId: t.moveId
        }), t.t === `react` && this.playCue(t.side, {
            clip: t.clip
        });
    }
    playCue(e, t) {
        if (t.clip) this.queues[e].push({
            name: t.clip
        }); else {
            let n = t.moveId ? this.db.moveById.get(t.moveId) : void 0;
            if (!n) return;
            let r = n.show ?? gg(n);
            this.queues[e].push({
                name: r.action,
                vfx: r.vfx,
                sfx: r.sfx,
                moveId: n.id
            });
        }
        this.clips[e] || this.startQueued(e);
    }
    startQueued(e) {
        let t = this.queues[e].shift();
        if (!t) {
            this.clips[e] = null;
            return;
        }
        if (this.clips[e] = {
            name: t.name,
            start: this.timeMs
        }, !t.vfx) return;
        let n = t.moveId ? this.db.moveById.get(t.moveId) : void 0, r = Hn(n), i = Ah(this.ui.canvas, this.battleScene(), this.battleBackdrop()), a = e === 0 ? i.you : i.foe, o = r.kind === `buff` || Vn(n) ? a : e === 0 ? i.foe : i.you, s = ug(t.vfx), c = n ? this.db.typeById.get(n.type)?.color : void 0;
        this.fxKind = this.kindOf(n?.type ?? ``), this.fx = vg(this.fx, s && c ? {
            ...s,
            color: c
        } : s, a, o), this.moveFxKind = r.kind, this.moveFxSide = e, this.moveFxSeed = r.seed, 
        this.moveFxAge = 0, this.pace !== `skip` && on(r.kind, r.pitch, `travel`);
    }
    pumpClips() {
        for (let e of [ 0, 1 ]) {
            let t = this.clips[e];
            if (!t) {
                this.queues[e].length && this.startQueued(e);
                continue;
            }
            if (t.name === `faint`) continue;
            let n = (this.timeMs - t.start) / 1e3;
            !hg(cg, t.name) && n >= mg(cg, t.name) && this.startQueued(e);
        }
    }
    fightSend(e) {
        this.fightOn === `zone` ? this.zoneNet?.send(e) : this.net?.send(e);
    }
    async loginGuest() {
        let e = this.ui.panel.querySelector(`#name`), t = e instanceof HTMLInputElement ? e.value : ``;
        await this.login(`/api/auth/guest`, {
            name: t
        });
    }
    async loginDev() {
        let e = this.ui.panel.querySelector(`#name`), t = this.ui.panel.querySelector(`#devpw`);
        await this.login(`/api/auth/dev`, {
            name: e instanceof HTMLInputElement ? e.value : ``,
            password: t instanceof HTMLInputElement ? t.value : ``
        });
    }
    async login(e, t) {
        try {
            let n = await fetch(v_() + e, {
                method: `POST`,
                headers: {
                    "content-type": `application/json`
                },
                body: JSON.stringify(t)
            }), r = await n.json();
            if (!n.ok || !r.token || !r.save) {
                this.say([ r.error ?? `進不去` ]);
                return;
            }
            this.token = r.token, localStorage.setItem(`bantu:session`, r.token), this.serverSave = r.save, 
            this.openZone();
        } catch {
            this.say([ `連線伺服器沒有開` ]);
        }
    }
    openZone() {
        if (!this.token) return;
        let e = ++this.zoneGen;
        this.zoneNet?.close(), this.movingZone = !1, this.zoneNet = new C_(b_(this.token), t => {
            e === this.zoneGen && this.onZone(t);
        }, () => {
            e === this.zoneGen && this.onZoneClose();
        }, y_(this.token)), this.mode = `networld`, this.render();
    }
    onZoneClose() {
        this.movingZone || this.mode === `networld` && this.say([ `連線中斷` ]);
    }
    onZone(e) {
        if (!e || typeof e != `object`) return;
        let t = e;
        if (t.op === `error` && typeof t.text == `string`) this.queueText = t.text, this.paintNetChat(); else if (t.op === `full`) this.movingZone = !0, 
        window.setTimeout(() => this.openZone(), 250); else if (t.op === `welcome`) {
            this.selfId = String(t.id ?? ``), this.channel = Number(t.channel ?? 0) || 0, this.netX = Number(t.x ?? 0), 
            this.netY = Number(t.y ?? 0), this.drawX = this.netX, this.drawY = this.netY, t.save && typeof t.save == `object` && (this.serverSave = t.save);
            let e = String(t.map ?? this.serverSave?.map ?? ``);
            this.enterMap(e).then(() => {
                this.serverSave?.pendingOverflow && this.openCourier();
            });
        } else t.op === `save` && t.save && typeof t.save == `object` ? (this.serverSave = t.save, 
        this.mode === `courier` && !this.serverSave.pendingOverflow && (this.mode = `networld`, 
        this.courierPick = ``, this.courierAskRelease = !1), this.render()) : t.op === `snap` ? this.applySnap(t) : t.op === `chat` ? (this.chat.push({
            from: String(t.from ?? ``),
            text: String(t.text ?? ``),
            scope: String(t.scope ?? `zone`)
        }), this.chat.length > 40 && this.chat.shift(), this.paintNetChat()) : t.op === `lines` && Array.isArray(t.lines) ? this.say(t.lines.filter(e => typeof e == `string`)) : t.op === `challenge` ? (this.challenge = {
            fromId: String(t.fromId ?? ``),
            fromName: String(t.fromName ?? b1)
        }, this.render()) : t.op === `queue` ? (this.queueText = String(t.text ?? ``), this.paintNetChat()) : t.op === `room` && typeof t.code == `string` ? (this.queueText = `配對到了`, 
        this.connect(t.code)) : t.op === `handoff` ? (this.movingZone = !0, this.netX = Number(t.x ?? this.netX), 
        this.netY = Number(t.y ?? this.netY), this.zoneNet?.close(), this.zoneNet = null, 
        window.setTimeout(() => this.openZone(), 40)) : t.op === `wild` && t.view && typeof t.view == `object` ? (t.save && typeof t.save == `object` && (this.serverSave = t.save), 
        this.showWild(t.view)) : t.op === `left` && typeof t.id == `string` && this.peers.delete(t.id);
    }
    applySnap(e) {
        this.netX = Number(e.x ?? this.netX), this.netY = Number(e.y ?? this.netY), typeof e.dir == `string` && (this.dir = e.dir), 
        this.channel = Number(e.channel ?? this.channel) || 0, this.hidden = Number(e.hidden ?? 0) || 0;
        let t = Array.isArray(e.others) ? e.others : [], n = new Set;
        this.nearNames = [];
        for (let e of t) {
            if (!e || typeof e != `object`) continue;
            let t = e;
            if (!t.id) continue;
            n.add(t.id);
            let r = this.peers.get(t.id), i = Number(t.x ?? 0), a = Number(t.y ?? 0);
            this.peers.set(t.id, {
                id: t.id,
                name: String(t.name ?? b1),
                x: i,
                y: a,
                drawX: r ? r.drawX : i,
                drawY: r ? r.drawY : a,
                dir: t.dir === `up` || t.dir === `down` || t.dir === `left` || t.dir === `right` ? t.dir : `down`
            }), this.nearNames.push(String(t.name ?? b1));
        }
        for (let e of [ ...this.peers.keys() ]) n.has(e) || this.peers.delete(e);
        let r = this.ui.panel.querySelector(`#near`);
        r && (r.textContent = `附近：` + (this.nearNames.length ? this.nearNames.join(`、`) : `附近沒有別人`));
    }
    showWild(e) {
        let t = e.phase === `switch` || e.phase === `end` ? e.phase : `choose`;
        if (this.remote = {
            op: `state`,
            code: ``,
            phase: t,
            youReady: !0,
            foeReady: !0,
            foeName: String(e.foeName ?? ``),
            you: e.you ?? null,
            foe: e.foe ?? null,
            moves: Array.isArray(e.moves) ? e.moves : [],
            transforms: [],
            items: Array.isArray(e.items) ? e.items : [],
            log: Array.isArray(e.log) ? e.log.filter(e => typeof e == `string`) : [],
            winner: e.outcome === `win0` || e.outcome === `caught` || e.outcome === `fled` ? `you` : e.outcome ? `foe` : null,
            exp: 0,
            banned: [],
            mustSwitch: e.mustSwitch === !0,
            cues: Array.isArray(e.cues) ? e.cues : [],
            cueSeq: Number(e.cueSeq ?? 0) || 0
        }, this.remote.cueSeq !== this.cueSeen) {
            this.cueSeen = this.remote.cueSeq;
            for (let e of this.remote.cues) this.playCue(e.who === `you` ? 0 : 1, e);
        }
        this.noteRemoteHp(this.remote.you?.members[this.remote.you.active]?.hp, this.remote.foe?.members[this.remote.foe.active]?.hp), 
        this.fightOn = `zone`, this.mode = `online`;
        let n = this.remote.log.slice(this.logSeen);
        this.logSeen = this.remote.log.length, n.length ? this.say(n) : this.render();
    }
    async enterMap(e) {
        if (!e) return;
        this.worldWanted = !0;
        let t = await be(e), n = sl(this.sceneUrls(t));
        n || this.paintLoadGate(0, 1, `正在更新遊戲資源…`);
        let r = await this.ensureScene(t, !n, n);
        r === !0 ? (this.region = t, this.mode === `networld` && this.render()) : r === !1 && (this.pendingScene = {
            map: e,
            x: Math.round(this.netX),
            y: Math.round(this.netY)
        });
    }
    netWalk() {
        if (!this.zoneNet) return;
        let e = this.heldDir(), t = ha(this.turnGate, e, this.timeMs, void 0, this.tapMode === `step`);
        if (this.turnGate = t.gate, t.action === `turn`) {
            this.dir = t.gate.facing;
            return;
        }
        if (t.action !== `step` || !e) return;
        let n = performance.now();
        n - this.lastInputAt < pa(!1, this.wantsRun()) || (this.lastInputAt = n, this.dir = e, 
        this.inputSeq += 1, this.zoneNet.send({
            op: `input`,
            seq: this.inputSeq,
            dir: e
        }));
    }
    pingZone() {
        let e = performance.now();
        e - this.lastPing < 1e3 || (this.lastPing = e, this.zoneNet?.send({
            op: `ping`
        }));
    }
    stepWalk(e) {
        if (!this.save || this.mode !== `world`) return;
        let t = e;
        for (let e = 0; e < 4; e++) {
            if (this.walkAge < this.walkSpan) {
                let e = this.walkAge, n = Yo(this.walkAge, this.walkSpan, t);
                if (this.walkAge = n.age, t = n.overflow, e < this.walkSpan * .5 && this.walkAge >= this.walkSpan * .5 && this.region) {
                    let e = this.region.rows[this.save.y]?.[this.save.x] ?? `.`;
                    un(wi(e, this.region.kind), this.wantsRun() ? 110 : void 0), this.followMon() && un(wi(e, this.region.kind), 180, !0), 
                    this.spawnDust(e);
                }
                if (this.viewX = Ho(this.walkFromX, this.save.x, this.walkAge, this.walkSpan), this.viewY = Ho(this.walkFromY, this.save.y, this.walkAge, this.walkSpan), 
                !n.arrived) return;
                this.viewX = this.save.x, this.viewY = this.save.y, this.stoppedAt = this.timeMs, 
                this.heldDir() || (this.settleAge = 0);
            } else this.viewX = this.save.x, this.viewY = this.save.y, t = 0;
            if (this.pendingWild && this.mode === `world` && !this.lines.length) {
                let e = this.pendingWild;
                this.pendingWild = null, this.bang = 1, this.encounterWait = 680, this.encounterWild = e, 
                hn(), tn();
                return;
            }
            if (this.lines.length || this.bang > 0 || this.busy || this.encounterWait > 0 || t <= 0 || !this.considerHeldMove() || this.walkAge >= this.walkSpan) return;
        }
    }
    stepFollow(e) {
        if (this.mode === `networld`) {
            this.resetFollow(Math.round(this.drawX), Math.round(this.drawY));
            return;
        }
        this.save && !sf(this.save.x, this.save.y, this.follow.x, this.follow.y, this.followGate()) && this.resetFollow();
        let t = this.walkSpan > 0 ? Math.min(1, this.walkAge / this.walkSpan) : 1, n = tf(this.follow, this.walkAge < this.walkSpan ? t : 1);
        this.followX = n.x, this.followY = n.y;
        let r = this.walkAge < this.walkSpan && (this.follow.fromX !== this.follow.x || this.follow.fromY !== this.follow.y), i = Zi(this.follow.x - this.follow.fromX, this.follow.y - this.follow.fromY, this.follow.dir);
        this.followFace = Qi(this.followFace, i, this.timeMs, r), this.follow = {
            ...this.follow,
            dir: this.followFace.dir
        };
    }
    followGate() {
        let e = this.region, t = this.save?.riding ? da(this.followMon(), this.db, this.save.flags).ride : void 0, n = this.mode === `networld` ? Math.round(this.drawX) : this.save?.x ?? 0, r = this.mode === `networld` ? Math.round(this.drawY) : this.save?.y ?? 0;
        return {
            open: (i, a) => !e || i === n && a === r || e.npcs.some(e => e.x === i && e.y === a) ? !1 : ba(e, i, a, this.db.tiles, t)
        };
    }
    resetFollow(e = this.save?.x ?? 0, t = this.save?.y ?? 0) {
        this.follow = af(e, t, this.dir, this.followGate()), this.followX = this.follow.x, 
        this.followY = this.follow.y, this.trail = [ {
            x: e,
            y: t
        }, {
            x: this.follow.x,
            y: this.follow.y
        } ];
    }
    stepFace(e) {
        this.dir === `left` && (this.faceTarget = 1), this.dir === `right` && (this.faceTarget = -1);
        let t = 1 - Math.exp(-e / 70);
        this.face += (this.faceTarget - this.face) * t;
    }
    touchUi() {
        return typeof window < `u` && window.matchMedia(`(pointer: coarse), (max-width: 800px), (max-height: 500px)`).matches;
    }
    syncBattleCanvas() {
        if (bantuCombat44.engaged(this.ui.canvas)) return bantuCombat44.fitCanvas(this.ui.canvas);
        let e = this.ui.canvas, t = this.mode === `battle` || this.mode === `switch` || this.mode === `online`, n = typeof window < `u` && window.innerWidth <= 800 && window.innerHeight > window.innerWidth;
        if (t && n) {
            let t = Math.max(1, Math.round(e.clientWidth || window.innerWidth)), n = Math.max(1, Math.round(e.clientHeight || window.innerHeight));
            (e.width !== t || e.height !== n) && (e.width = t, e.height = n);
            let r = Math.ceil(this.ui.panel.getBoundingClientRect().height);
            this.ui.stage.style.setProperty(`--battle-dock`, `${Math.max(168, r + 12)}px`);
        } else if ((this.mode === `world` || this.mode === `networld`) && n) {
            let t = e.getBoundingClientRect(), n = Math.min(2, window.devicePixelRatio || 1), r = Math.max(1, Math.round((t.width || window.innerWidth) * n)), i = Math.max(1, Math.round((t.height || window.innerWidth * 9 / 16) * n));
            (e.width !== r || e.height !== i) && (e.width = r, e.height = i), this.ui.stage.style.removeProperty(`--battle-dock`);
        } else (e.width !== 1280 || e.height !== 720) && (e.width = jm, e.height = 720), 
        this.ui.stage.style.removeProperty(`--battle-dock`);
    }
    evolveT() {
        if (!this.curtain || this.curtain.kind !== `evolve`) return 0;
        let e = Jc(1800, this.pace);
        return e <= 0 ? 1 : Math.min(1, (this.timeMs - this.curtain.started) / e);
    }
    spawnDust(e = `.`) {
        let t = Oi(e, this.region?.kind ?? `route`);
        if (t === `none`) return;
        let n = this.stepParity ? `right` : `left`, r = n === `right` ? .12 : -.12, i = this.dir === `left` ? Math.PI : this.dir === `right` ? 0 : this.dir === `up` ? -Math.PI / 2 : Math.PI / 2, a = this.viewX + .5 + (this.dir === `left` || this.dir === `right` ? 0 : r), o = this.viewY + .92 + (this.dir === `up` || this.dir === `down` ? 0 : r * .2);
        if (t === `print`) this.dust.push({
            x: a,
            y: o,
            vx: 0,
            vy: 0,
            life: ki(),
            max: ki(),
            kind: `print`,
            face: i,
            foot: n
        }); else if (t === `leaf`) {
            let e = this.dust.filter(e => e.kind === `leaf`).length, t = Math.max(0, Mi() - e), n = Math.min(t, ji(this.walkStride));
            for (let e = 0; e < n; e++) this.dust.push({
                x: a + (e - 1) * .04,
                y: o - .04,
                vx: (e - 1) * .08,
                vy: -.12,
                life: Ai(),
                max: Ai(),
                kind: `leaf`
            });
        } else t === `splash` ? this.dust.push({
            x: a,
            y: o,
            vx: 0,
            vy: 0,
            life: 420,
            max: 420,
            kind: `ripple`
        }) : Yd(this.fxMode) && this.dust.push({
            x: a,
            y: o,
            vx: 0,
            vy: 0,
            life: 280,
            max: 280,
            kind: `dust`
        });
    }
    wantsRun() {
        return !this.save?.riding && (this.runHeld || this.runLock);
    }
    wantsSprint() {
        return !!this.save?.riding && (this.runHeld || this.runLock);
    }
    rideLift() {
        if (!this.rideMotion) return +!!this.save?.riding;
        let e = this.rideMotion.kind === `mount` ? 420 : 360, t = Math.max(0, Math.min(1, (this.timeMs - this.rideMotion.started) / e));
        return this.rideMotion.kind === `mount` ? t : 1 - t;
    }
    paintRunBtn() {
        let e = document.querySelector(`#runbtn`);
        if (!(e instanceof HTMLButtonElement)) return;
        e.hidden = this.mode !== `world` && this.mode !== `networld` || !!this.lines.length || !this.save;
        let t = !!this.save?.riding, n = this.runLock || this.runHeld, r = this.touchUi() ? `` : `<span class="keypill">${Q(Y(`run`, this.binds))}</span>`;
        e.innerHTML = (t ? n ? `衝刺` : `騎行` : n ? `跑步` : `步行`) + r, e.classList.toggle(`on`, n), 
        e.title = n ? `跑步中，身體前傾、步幅加大` : `按下開始跑步`, this.paintRideBtns();
    }
    paintRideBtns() {
        let e = (this.mode === `world` || this.mode === `networld`) && !this.lines.length && !!this.save, t = document.querySelector(`#ridebtn`), n = document.querySelector(`#skillbtn`);
        if (t instanceof HTMLButtonElement) {
            t.hidden = !e;
            let n = this.carryMountIndex() >= 0;
            t.disabled = !n, t.innerHTML = this.touchUi() ? `騎乘` : `騎乘<span class="keypill">${Q(Y(`ride`, this.binds))}</span>`, 
            t.title = n ? `騎上可騎乘的夥伴` : `尚未解鎖坐騎：需要可騎乘且願意同行的夥伴`;
        }
        n instanceof HTMLButtonElement && (n.hidden = !e, n.innerHTML = this.touchUi() ? `夥伴技` : `夥伴技<span class="keypill">${Q(Y(`skill`, this.binds))}</span>`, 
        n.title = `使用同行夥伴的探索技能`);
    }
    stepRideMotion() {
        let e = this.rideMotion, t = this.save;
        if (!e || !t) return;
        let n = e.kind === `mount` ? 420 : 360;
        if (!(this.timeMs - e.started < n)) {
            if (this.rideMotion = null, e.kind === `mount`) {
                t.riding = !0;
                let e = this.followMon(), n = Fs(t, this.db) < this.db.world.progression.required;
                this.say([ `騎上了` + (e ? B(e, this.db) : `夥伴`), n ? $i + `。` + la : `` ]);
            } else t.riding = !1, this.say([ `跳下站穩，改為步行` ]);
            this.persist();
        }
    }
    stepDefeat() {
        if (!this.defeatShow || !this.save || this.busy) return;
        this.busy = !0, this.defeatShow = null, this.clearTravelPose(), this.heal(), this.save.riding = !1;
        let e = sd(this.save.map, this.db.places);
        this.save.respawn = {
            map: e.map,
            x: e.x,
            y: e.y
        }, this.save.x = e.x, this.save.y = e.y;
        let t = [ ...this.pendingDefeat, cd(e.name) ];
        this.pendingDefeat = [];
        let n = t.some(e => e.includes(`認輸`)) ? `認輸` : `全滅`;
        this.notice = `正在返回` + e.name + `並恢復隊伍。`, this.noticeMs = 1600, this.enter(e.map, e.x, e.y).then(e => {
            this.clearTravelPose(), this.heal(), this.busy = !1, e ? (this.settleCard = {
                ...yi(n, t),
                open: !1
            }, this.paintRunBtn(), this.render()) : (this.notice = `還沒回到休息處，請稍候。`, this.noticeMs = 2400, 
            this.defeatShow = {
                started: this.timeMs
            }, this.render());
        });
    }
    usePartnerSkill(e) {
        let t = this.save, n = this.region;
        t && n && (this.skillAsk = !1, this.skillMotion = {
            skill: e,
            started: this.timeMs
        }, this.skillGranted = !1, this.interactHop = 1, this.banner = e === `尋寶` ? `嗅聞` : e === `採集` ? `俯身` : `偵查`, 
        this.bannerMs = 700, e === `偵查附近萌伴` && this.faceNearestGrass(), this.render());
    }
    finishSkillMotion(e = !1) {
        let t = this.skillMotion, n = this.save, r = this.region;
        if (!t || !n || !r || this.skillGranted || !e && this.timeMs - t.started < 680) return;
        this.skillMotion = null, this.skillGranted = !0;
        let i = this.followMon();
        if (t.skill === `偵查附近萌伴`) {
            let e = gf(r, n, this.db);
            for (let t of e) Df(n, r.id, t.speciesId);
            this.scoutRows = e, this.persist(), this.render();
            return;
        }
        if (t.skill === `尋寶`) {
            this.say([ yf({
                x: n.x,
                y: n.y
            }, this.nearestTreasure()) ]);
            return;
        }
        let a = xf(r.id, n.x, n.y);
        if (n.forageKeys ??= [], n.forageKeys.includes(a)) {
            this.say([ `這裡已經採過了，沒有再拿到東西。` ]);
            return;
        }
        let o = r.rows[n.y]?.[n.x] ?? `.`;
        o !== `g` && o !== `.` && o !== `,` && o !== `f` && o !== `r` ? this.say([ hf(`採集`, {
            tile: o,
            nearby: [],
            regionName: r.name
        }) ]) : (n.forageKeys.push(a), n.items.nest_fiber = (n.items.nest_fiber ?? 0) + 1, 
        this.persist(), this.say([ bf(i?.speciesId ?? 0), `巢絲已放入背包，只會入袋一次。` ]));
    }
    nearestTreasure() {
        let e = this.save, t = this.region;
        if (!e || !t) return null;
        for (let n = 0; n < t.rows.length; n++) {
            let r = t.rows[n] ?? ``;
            for (let i = 0; i < r.length; i++) if ((r[i] === `g` || r[i] === `.` || r[i] === `f`) && Sa(t, e.x, e.y, i, n, this.db.tiles) < 40) return {
                x: i,
                y: n
            };
        }
        return null;
    }
    faceNearestGrass() {
        let e = this.save, t = this.region;
        if (!e || !t) return;
        let n = null;
        for (let r = 0; r < t.rows.length; r++) {
            let i = t.rows[r] ?? ``;
            for (let t = 0; t < i.length; t++) {
                if (i[t] !== `r` && i[t] !== `g`) continue;
                let a = Math.abs(t - e.x) + Math.abs(r - e.y);
                (!n || a < n.d) && (n = {
                    x: t,
                    y: r,
                    d: a
                });
            }
        }
        if (!n) return;
        let r = n.x - e.x, i = n.y - e.y;
        this.dir = Math.abs(r) > Math.abs(i) ? r < 0 ? `left` : `right` : i < 0 ? `up` : `down`;
    }
    inspectDiscovery() {
        let e = this.save;
        e && (e.flags.includes(mu.flag) ? this.say([ `側巷的花已經看過了，沒有新的東西。` ]) : (e.flags.push(mu.flag), 
        Ds(e, mu.item, 1), this.persist(), this.say([ `花叢後面藏著一小束巢纖。這份發現只領一次。` ])));
    }
    talkReviewPanel() {
        return `<div class="card"><h3>對話回看</h3>${this.talkLog.length ? this.talkLog.map(e => `<p>${Q(e)}</p>`).join(``) : `<p>還沒有可回看的對話。</p>`}</div><button data-act="talk-review-close">返回</button>`;
    }
    cueRiver() {
        if (!this.save || !this.region || this.mode !== `world` || this.timeMs - this.riverCue < 900) return;
        this.riverCue = this.timeMs;
        let e = 99;
        for (let t = 0; t < this.region.rows.length; t++) {
            let n = this.region.rows[t] ?? ``;
            for (let r = 0; r < n.length; r++) n[r] === `~` && (e = Math.min(e, Math.abs(r - this.save.x) + Math.abs(t - this.save.y)));
        }
        e < 8 && dn(e);
    }
    finishCatchName(e) {
        let t = this.catchResult, n = this.save;
        if (this.catchLock || !t || !n) return;
        this.catchLock = !0;
        let r = [ ...n.party, ...n.box, ...n.daycare, ...n.pendingOverflow ? [ n.pendingOverflow ] : [] ].find(e => e.uid === t.uid), i = this.db.speciesById.get(t.speciesId)?.name ?? `夥伴`;
        if (!e && r) {
            let e = this.ui.panel.querySelector(`#catch-nick`);
            r.nickname = zi(e instanceof HTMLInputElement ? e.value : this.catchNick, i);
        }
        this.catchResult = null, this.catchNick = ``, this.catchLock = !1, this.persist();
        let a = this.heldNotes;
        this.heldNotes = [], a.length ? this.say(a) : this.render();
    }
    stepDust(e) {
        if (this.walkAge >= this.walkSpan && this.timeMs - this.stoppedAt > 1e3) {
            this.dust = [];
            return;
        }
        let t = [];
        for (let n of this.dust) {
            let r = n.life - e;
            if (r <= 0) continue;
            let i = n.kind === `print` || n.kind === `ripple` ? 0 : 1;
            t.push({
                ...n,
                x: n.x + n.vx * i * (e / 1e3),
                y: n.y + n.vy * i * (e / 1e3),
                life: r
            });
        }
        this.dust = t;
    }
    stepShow(e) {
        this.lungeSide !== null && (this.lungeAge += e, this.lungeAge >= h1 && (this.lungeSide = null)), 
        this.hitSide !== null && (this.hitAge += e, this.hitAge >= g1 && (this.hitSide = null)), 
        this.moveFxKind && (this.moveFxAge += e, this.moveFxAge >= 560 && (this.moveFxKind = null));
    }
    moveFxFrame() {
        if (this.moveFxKind) return {
            kind: this.moveFxKind,
            side: this.moveFxSide,
            seed: this.moveFxSeed,
            name44: this.visualName44, span44: this.visualSpan44, reduced44: this.pace === `skip`,
            t: Math.min(1, this.moveFxAge / 560),
            phase: this.movePhase,
            style: this.moveStyle
        };
    }
    lungeFrame() {
        if (this.lungeSide !== null) return {
            side: this.lungeSide,
            t: Math.min(1, this.lungeAge / h1)
        };
    }
    hitFrame() {
        if (this.hitSide !== null) return {
            side: this.hitSide,
            t: Math.min(1, this.hitAge / g1)
        };
    }
    syncMusic() {
        this.mode === `battle` || this.mode === `switch` || this.mode === `online` && this.remote && this.remote.phase !== `lobby` ? Yt(`battle`) : this.region ? Yt(this.region.kind === `town` ? `town` : `field`) : Yt(`town`);
    }
    kindOf(e) {
        return e === `t01` || e === `t18` ? `ember` : e === `t03` || e === `t09` || e === `t17` ? `ripple` : e === `t02` || e === `t08` ? `leaf` : e === `t10` || e === `t21` || e === `t23` ? `slash` : `mote`;
    }
    tileSize() {
        let e = this.region?.rows[0]?.length || 1, t = this.region?.rows.length || 1, n = this.ui.canvas.width || 1280, r = this.ui.canvas.height || 720;
        return this.region && (this.region.id === `bay-town` || this.region.id === `field-route`) ? Rm(this.region.id, e, t, n, r) : 48;
    }
    cameraTarget(e, t) {
        let n = this.tileSize(), r = this.ui.canvas.width || 1280, i = this.ui.canvas.height || 720, a = (this.region?.rows[0]?.length ?? 1) * n, o = (this.region?.rows.length ?? 1) * n, s = Xm(this.touchUi(), 58, r), c = this.ui.hotbar && !this.ui.hotbar.hidden ? this.ui.hotbar.getBoundingClientRect().height : 0, l = this.ui.canvas.getBoundingClientRect(), u = l.height > 0 ? i / l.height : 1, d = Math.max(72, c * u + 18);
        return bi({
            x: e,
            y: t,
            tile: n,
            viewW: r,
            viewH: i,
            worldW: a,
            worldH: o,
            headPx: n * (bantuWorld44.HEIGHT + .14),
            footPx: n * .94,
            topSafe: 28,
            bottomSafe: d,
            radar: s,
            pad: Gu(r, i)
        });
    }
    snapCamera() {
        let e = this.mode === `networld` ? {
            x: this.drawX,
            y: this.drawY
        } : {
            x: this.viewX,
            y: this.viewY
        }, t = this.cameraTarget(e.x, e.y);
        this.camX = t.x, this.camY = t.y;
    }
    easeCamera(e) {
        if (!this.region) return;
        let t = this.mode === `networld` ? {
            x: this.drawX,
            y: this.drawY
        } : {
            x: this.viewX,
            y: this.viewY
        }, n = this.cameraTarget(t.x, t.y);
        this.camX = bantuWorld44.camera(this.camX,n.x,e,this.tileSize()), this.camY = bantuWorld44.camera(this.camY,n.y,e,this.tileSize());
    }
    stepHp(e) {
        if (this.hpAge < 1) {
            let t = this.mode === `battle` || this.mode === `online` ? Jc(_1, this.pace) : _1;
            this.hpAge = t <= 0 ? 1 : Math.min(1, this.hpAge + e / t);
            let n = this.hpAge * this.hpAge * (3 - 2 * this.hpAge);
            this.shownHp = [ this.hpFrom[0] + (this.hpTo[0] - this.hpFrom[0]) * n, this.hpFrom[1] + (this.hpTo[1] - this.hpFrom[1]) * n ];
        }
        this.floats = this.floats.filter(e => this.timeMs - e.born < 1150);
        let t = this.battle?.sides[0].party[this.battle.sides[0].active];
        if (t) {
            let e = t.mon.exp;
            this.shownExp += (e - this.shownExp) * .12, t.stats.hp > 0 && this.shownHp[0] / t.stats.hp, 
            id(this.shownHp[0], t.stats.hp) && !this.lowHpCued && (this.lowHpCued = !0, wn(), 
            this.battleBanner = `疲憊：生命低於四分之一。補血超過四分之一後會恢復。`, this.battleBannerMs = 2200), id(t.mon.hp, t.stats.hp) || (this.lowHpCued = !1);
        }
    }
    floatFrames() {
        return this.floats.map(e => ({
            side: e.side,
            amount: e.amount,
            age: (this.timeMs - e.born) / 1e3,
            tag: e.tag
        }));
    }
    queueBeats(e) {
        this.beats = [];
        let t = [], n = () => {
            for (;t.length; ) this.beats.push({
                kind: `line`,
                text: t.shift() ?? ``
            });
        };
        for (let r of e) {
            if (r.t === `show` && r.side === 0 && (this.lastMoveName = this.db.moveById.get(r.moveId)?.name ?? this.lastMoveName), 
            r.t === `text` && this.battleLog.push(r.s), r.t === `hp`) {
                let e = r.side === 0 ? `我方` : `對方`, t = Nd(this.shownHp[r.side]);
                this.battleLog.push(Pd(e, t, Nd(r.hp), e === `我方` ? `對方招式` : `我方招式`)), this.battleLog.push(e + `生命 ` + Nd(r.hp) + `／` + r.max);
            }
            if (r.t === `text`) r.s.includes(`打中要害`) && (this.floatTag = `要害`, this.battleBanner = `打中要害`, 
            this.battleBannerMs = 800, hn()), r.s.includes(`屬性克制`) && (this.floatTag = `克制`, 
            this.battleBanner = `效果極佳！`, this.battleBannerMs = 900), r.s.includes(`屬性被壓住`) && (this.battleBanner = `效果減半`, 
            this.battleBannerMs = 900), r.s.includes(`使出`) || r.s.includes(`使用了`) || r.s.includes(`換上`) ? (n(), 
            this.beats.push({
                kind: `line`,
                text: r.s
            })) : t.push(r.s); else if (r.t === `show`) {
                let e = r.moveId ? this.db.moveById.get(r.moveId) : void 0, t = this.battle?.sides[r.side].party[this.battle.sides[r.side].active]?.mon.speciesId, n = ar(e, this.db.speciesById.get(t ?? 1)?.bodyArchetype ?? `quadruped`);
                this.beats.push({
                    kind: `wait`,
                    ms: n.windupMs,
                    phase: `windup`,
                    side: r.side,
                    moveId: r.moveId
                }), this.beats.push({
                    kind: `wait`,
                    ms: n.travelMs,
                    phase: `travel`,
                    side: r.side,
                    moveId: r.moveId,
                    lunge: n.style === `pounce` || n.style === `dive` ? r.side : void 0
                }), this.beats.push({
                    kind: `cue`,
                    side: r.side,
                    moveId: r.moveId
                }), this.beats.push({
                    kind: `wait`,
                    ms: n.hitstopMs,
                    phase: `hitstop`,
                    side: r.side,
                    moveId: r.moveId
                }), n.kind === `buff` ? this.beats.push({
                    kind: `wait`,
                    ms: n.impactMs,
                    phase: `impact`,
                    side: r.side,
                    moveId: r.moveId
                }) : this.beats.push({
                    kind: `wait`,
                    ms: n.impactMs,
                    phase: `impact`,
                    side: r.side,
                    moveId: r.moveId,
                    hit: +(r.side === 0)
                });
            } else r.t === `react` ? (r.clip === `faint` && vn(), this.beats.push({
                kind: `cue`,
                side: r.side,
                clip: r.clip
            })) : r.t === `switch` ? this.beats.push({
                kind: `switch`,
                side: r.side
            }) : r.t === `hp` && (this.beats.push({
                kind: `hp`,
                side: r.side,
                hp: r.hp
            }), n());
        }
        n(), this.beats.length || this.beats.push({
            kind: `line`,
            text: `……`
        }), this.presenting = !0, this.pumpBeat();
    }
    pumpBeat() {
        for (;this.beats.length; ) {
            let e = this.beats.shift();
            if (!e) break;
            if (e.kind === `wait`) {
                if (this.beatHold = Jc(e.ms, this.pace), e.phase && (this.movePhase = e.phase), 
                e.moveId && e.phase) {
                    let t = this.db.moveById.get(e.moveId), n = Hn(t), r = e.phase === `windup` ? `windup` : e.phase === `travel` ? `travel` : e.phase === `impact` ? `impact` : null;
                    r && this.pace !== `skip` && on(n.kind, n.pitch, r), this.moveFxKind = n.kind, this.moveFxSide = e.side ?? 0, 
                    this.moveFxSeed = n.seed, this.moveFxAge = 0;
                    let i = e.side === void 0 ? void 0 : this.battle?.sides[e.side].party[this.battle.sides[e.side].active]?.mon.speciesId;
                    this.moveStyle = ar(t, this.db.speciesById.get(i ?? 1)?.bodyArchetype ?? `quadruped`).style; this.visualSpan44 = this.beatHold; this.visualName44 = t?.name;
                }
                if (e.lunge !== void 0 && (this.lungeSide = e.lunge, this.lungeAge = 0), e.hit !== void 0 && (this.hitSide = e.hit, 
                this.hitAge = 0, this.pace !== `skip` && gn((e.moveId ? this.db.moveById.get(e.moveId) : void 0)?.type), 
                this.shakeOn && navigator.vibrate?.(28)), this.beatHold <= 0) continue;
                return;
            }
            if (e.kind === `cue`) this.playCue(e.side, {
                moveId: e.moveId,
                clip: e.clip
            }); else {
                if (e.kind === `switch`) {
                    if (this.resetActiveSlot(e.side), this.beatHold = Jc(420, this.pace), this.beatHold <= 0) continue;
                    return;
                }
                if (e.kind === `hp`) {
                    let t = e.side, n = this.shownHp[t];
                    this.hpFrom = [ ...this.shownHp ], this.hpTo = [ ...this.shownHp ], this.hpTo[t] = e.hp, 
                    this.hpAge = 0;
                    let r = Math.round(n - e.hp);
                    r > 0 && this.floats.push({
                        side: t,
                        amount: r,
                        born: this.timeMs,
                        tag: this.floatTag || void 0
                    }), this.floatTag = ``, this.beatHold = Jc(_1, this.pace);
                    return;
                }
                this.say([ e.text ], () => this.pumpBeat());
                return;
            }
        }
        this.finishPresent();
    }
    finishPresent() {
        if (this.presenting = !1, this.pendingCatch) {
            let e = this.pendingCatch;
            this.pendingCatch = null, this.catchPass = !0, this.localAct(e);
        } else this.afterBeat();
    }
    stepBeats(e) {
        if (this.beatHold > 0) this.beatHold = Math.max(0, this.beatHold - e), this.beatHold === 0 && this.presenting && !this.lines.length && (this.beats.length ? this.pumpBeat() : this.finishPresent()); else if (this.presenting && this.beats.length && !this.lines.length && this.hpAge >= 1 && this.pumpBeat(), 
        (this.mode === `battle` || this.mode === `online`) && this.lines.length && this.chars >= (this.lines[0]?.length ?? 0)) {
            this.charClock += e;
            let t = this.lines[0] ?? ``, n = Jc(t.includes(`削弱`) || t.includes(`拍`) || t.includes(`罩住`) ? 2400 : t.includes(`使出`) ? v1 : y1, this.pace);
            this.charClock > n && this.advance();
        }
    }
    glide(e) {
        let t = 1 - Math.exp(-e / 90);
        this.drawX += (this.netX - this.drawX) * t, this.drawY += (this.netY - this.drawY) * t;
        for (let e of this.peers.values()) e.drawX += (e.x - e.drawX) * t, e.drawY += (e.y - e.drawY) * t;
    }
    sendChat(e) {
        let t = this.ui.panel.querySelector(`#chat`), n = t instanceof HTMLInputElement ? t.value.trim() : ``;
        n && (this.zoneNet?.send({
            op: `chat`,
            scope: e,
            text: n
        }), t instanceof HTMLInputElement && (t.value = ``));
    }
    challengeNear() {
        let e = [ ...this.peers.values() ][0];
        e ? this.zoneNet?.send({
            op: `challenge`,
            targetId: e.id
        }) : this.say([ `附近沒有可以挑戰的人` ]);
    }
    paintNetChat() {
        let e = this.ui.panel.querySelector(`#chatlog`);
        e && (e.textContent = this.chat.slice(-8).map(e => e.from + `：` + e.text).join(`\n`));
        let t = this.ui.panel.querySelector(`#queue`);
        t ? t.textContent = this.queueText : this.queueText && (this.ui.log.textContent = this.queueText);
    }
    async showFriends() {
        try {
            let e = await (await fetch(v_() + `/api/friends`, {
                headers: {
                    authorization: `Bearer ` + this.token
                }
            })).json(), t = (e.friends ?? []).map(e => e.name), n = this.ui.panel.querySelector(`#chat`), r = n instanceof HTMLInputElement ? n.value.trim() : ``;
            r && await fetch(v_() + `/api/friends`, {
                method: `POST`,
                headers: {
                    "content-type": `application/json`,
                    authorization: `Bearer ` + this.token
                },
                body: JSON.stringify({
                    name: r
                })
            });
            let i = r ? await fetch(v_() + `/api/friends`, {
                headers: {
                    authorization: `Bearer ` + this.token
                }
            }) : null, a = i ? (await i.json()).friends ?? [] : e.friends ?? [];
            this.say([ a.length ? `朋友：` + a.map(e => e.name).join(`、`) : t.length ? `朋友：` + t.join(`、`) : `還沒有朋友。在說話框打名字再按朋友名單。` ]);
        } catch {
            this.say([ `讀不到朋友名單` ]);
        }
    }
    async claimRoom() {
        if (this.token && this.roomCode) try {
            let e = await (await fetch(v_() + `/api/rooms/claim`, {
                method: `POST`,
                headers: {
                    "content-type": `application/json`,
                    authorization: `Bearer ` + this.token
                },
                body: JSON.stringify({
                    code: this.roomCode
                })
            })).json();
            e.save && (this.serverSave = e.save), e.exp && this.say([ `伺服器記下了這場結果` ]);
        } catch {
            this.say([ `結果沒有寫回伺服器` ]);
        }
    }
    leaveNet() {
        this.zoneGen++, this.zoneNet?.close(), this.zoneNet = null, this.net?.close(), this.net = null, 
        this.remote = null, this.peers.clear(), this.token = ``, this.serverSave = null, 
        localStorage.removeItem(`bantu:session`), this.mode = `title`, this.render();
    }
    debugApi() {
        return {
            start: e => this.debugStart(e),
            goto: (e, t, n) => this.enter(e, t, n),
            battle: (e, t) => this.debugBattle(e ?? 10, t ?? 4),
            primeCatch: () => this.primeCatch(),
            cage: () => this.debugCage(),
            rhythm: () => this.debugRhythm(),
            polish: () => this.debugPolish(),
            mine: () => this.debugMine(),
            tianwu: () => this.debugTianwu(),
            trainerBattle: () => {
                this.save || this.debugStart(b1);
                let e = this.db.trainerById.get(`g1`);
                e && (this.trainerId = `g1`, this.lines = [], this.after = null, this.startTrainer(e.party));
            },
            mouseLead: () => {
                if (this.save || this.debugStart(b1), !this.save) return;
                let e = To(18, 6, this.db, 3).mon;
                this.save.party = [ e, ...this.save.party.filter(e => e.speciesId !== 18) ], this.save.follower = 0, 
                this.persist(), this.render();
            },
            lungLead: () => {
                if (this.save || this.debugStart(b1), !this.save) return;
                let e = To(18, 9, this.db, 3, {
                    traitIds: [ `sea_lung` ]
                }).mon, t = To(20, 8, this.db, 3).mon;
                this.save.party = [ e, t ], this.save.follower = 0, this.persist(), this.render();
            },
            battleBag: () => this.debugBattleBag(),
            stars: () => this.debugStars(),
            fatigue: () => this.debugFatigue(),
            quiet: () => {
                this.lines = [], this.after = null, this.bannerMs = 0, this.noticeMs = 0, this.mapFade = 0, 
                this.presenting = !1, this.catchResult = null, this.catchNick = ``, this.skillAsk = !1, 
                this.rideMotion = null, this.defeatShow = null, this.challengeAsk = ``, this.mineAsk = !1, 
                this.itemAsk = ``, this.starNote = ``, this.mateAsk = ``, this.scoutRows = null, 
                this.skillMotion = null, this.save && (this.mode = `world`), this.render();
            },
            face: e => {
                this.dir = e, this.render();
            },
            settings: () => {
                this.mode = `settings`, this.lines = [], this.render();
            },
            party: () => {
                if (this.save && this.save.party.length < 2) {
                    let e = To(4, 8, this.db, 21).mon;
                    this.save.party.push(e);
                }
                this.mode = `party`, this.lines = [], this.render();
            },
            shop: () => {
                this.shopId = `general`, this.shopQty = {}, this.mode = `shop`, this.lines = [], 
                this.render();
            },
            forge: () => {
                this.mode = `forge`, this.lines = [], this.render();
            },
            bag: () => {
                this.mode = `bag`, this.lines = [], this.ensureBagSel(), this.render();
            },
            save: () => {
                this.persist(), this.mode = `save`, this.lines = [], this.render();
            },
            quests: () => {
                this.mode = `quests`, this.lines = [], this.render();
            },
            map: () => {
                this.mapPick = this.save?.map ?? ``, this.mode = `map`, this.lines = [], this.render();
            },
            storyReady: () => {
                if (this.save) {
                    for (let e of [ `quest_start`, `quest_field_call`, `quest_g1`, `quest_poach` ]) this.save.quests[e] = {
                        step: 1,
                        done: !0
                    }, this.save.flags.includes(`quest_claim_` + e) || this.save.flags.push(`quest_claim_` + e);
                    this.persist(), this.render();
                }
            },
            ending: () => {
                if (this.save) {
                    for (let e of [ `quest_start`, `quest_field_call`, `quest_g1`, `quest_poach`, `quest_g9` ]) this.save.quests[e] = {
                        step: 1,
                        done: !0
                    }, this.save.flags.includes(`quest_claim_` + e) || this.save.flags.push(`quest_claim_` + e);
                    this.save.beaten.includes(`g9`) || this.save.beaten.push(`g9`), this.save.flags = this.save.flags.filter(e => e !== `chapter1_ending_closed`), 
                    this.openEnding();
                }
            },
            dex: (e = 1) => {
                this.dexPick = e, this.dexQuery = ``, this.dexType = ``, this.dexStatus = `all`, 
                this.openDex();
            },
            cageFail: (e = !0) => this.debugCageFail(e),
            rhythmEarly: () => this.debugRhythmEarly(),
            rideReady: (e = 12) => {
                this.save || this.debugStart(), this.save && (this.save.party.some(t => t.speciesId === e) || this.save.party.push(To(e, 12, this.db, 31).mon), 
                this.save.follower = this.save.party.findIndex(t => t.speciesId === e), this.syncFollower(), 
                this.mode = `ride`, this.lines = [], this.render());
            },
            rideNow: () => {
                if (!this.save) return;
                let e = this.carryMountIndex();
                e < 0 ? (this.save.riding = !1, this.say([ ta ])) : (this.save.follower = e, this.syncFollower(), 
                this.rideMotion = null, this.save.riding = !0, this.mode = `world`, this.lines = [], 
                this.render());
            },
            catchMenu: () => {
                this.battle || this.debugBattle(10, 4), this.lines = [], this.presenting = !1, this.battleMenu = `catch`, 
                this.mode = `battle`, this.render();
            },
            catchWin: () => {
                this.save || this.debugStart(), this.battle || this.debugBattle(10, 4), this.primeCatch(), 
                this.debugCage();
            },
            snap: () => ({
                mode: this.mode,
                x: this.save?.x,
                y: this.save?.y,
                dir: this.dir,
                followX: this.follow.x,
                followY: this.follow.y,
                lines: this.lines[0] ?? ``,
                battle: !!this.battle,
                cage: this.cageShow ? this.cageFrame()?.phase : ``,
                presenting: this.presenting,
                riding: !!this.save?.riding,
                catchResult: !!this.catchResult
            })
        };
    }
    debugStart(e) {
        this.draft = e || b1;
        let t = this.db.quiz.candidates[0]?.speciesId ?? 1;
        return this.choose(t);
    }
    debugBattle(e, t) {
        this.save || this.debugStart(b1), this.lines = [], this.after = null, this.startWild(e, t);
    }
    debugCageFail(e) {
        this.battle || this.debugBattle(10, 4), this.lines = [], this.after = null, this.presenting = !1, 
        this.beatHold = 0, this.catchLock = !1, this.pace = `normal`;
        let t = this.battle?.sides[1].party[0];
        if (t && (t.mon.hp = e ? Math.max(1, Math.round(t.stats.hp * .82)) : Math.max(1, Math.round(t.stats.hp * .4)), 
        this.shownHp[1] = t.mon.hp), this.battle) for (let e = 1; e < 8e3; e++) {
            let [t] = z(e);
            if (t > .92) {
                this.battle.rng = e;
                break;
            }
        }
        let n = Object.keys(this.save?.items ?? {}).find(e => this.db.itemById.get(e)?.effect.catchPower) ?? `clip`;
        this.beginCage(n);
    }
    debugRhythmEarly() {
        this.battle || this.debugBattle(10, 4), this.lines = [], this.presenting = !1, this.beatHold = 0, 
        this.bondOffer = `food`, this.startRhythm(), this.rhythm && (this.rhythm.started = this.timeMs - 1500, 
        this.tapBeat());
    }
    debugCage() {
        this.battle || this.debugBattle(10, 4), this.lines = [], this.presenting = !1, this.beatHold = 0, 
        this.catchLock = !1;
        let e = Object.keys(this.save?.items ?? {}).find(e => this.db.itemById.get(e)?.effect.catchPower) ?? `clip`;
        this.primeCatch(), this.beginCage(e);
    }
    debugRhythm() {
        this.battle || this.debugBattle(10, 4), this.lines = [], this.presenting = !1, this.beatHold = 0, 
        this.bondOffer = `food`, this.startRhythm();
    }
    debugMine() {
        this.save || this.debugStart(b1), this.lines = [], this.after = null, this.enter(`field-route`, 26, 2).then(() => {
            this.mineAsk = !0, this.mineExit = {
                map: `cave-ore`,
                x: 23,
                y: 33
            }, this.render();
        });
    }
    debugTianwu() {
        this.save || this.debugStart(b1), this.lines = [], this.after = null, this.trainerId = `g1`, 
        this.challengeAsk = `g1`, this.mode = `world`, this.render();
    }
    debugBattleBag() {
        this.battle || this.debugBattle(20, 8), this.save && (this.save.items.ore_01 = Math.max(1, this.save.items.ore_01 ?? 0), 
        this.save.items.roselle = Math.max(1, this.save.items.roselle ?? 0)), this.lines = [], 
        this.presenting = !1;
        let e = this.battle?.sides[0].party[this.battle.sides[0].active];
        e && (e.mon.hp = Math.max(1, Math.round(e.stats.hp * .42)), this.shownHp[0] = e.mon.hp), 
        this.battleMenu = `items`, this.itemAsk = ``, this.starNote = ``, this.render();
    }
    debugStars() {
        this.battle || this.debugBattle(20, 8), this.lines = [], this.presenting = !1, this.starNote = `星級`, 
        this.render();
    }
    debugFatigue() {
        this.battle || this.debugBattle(20, 8), this.lines = [], this.presenting = !1;
        let e = this.battle?.sides[0].party[this.battle.sides[0].active];
        e && (e.mon.hp = Math.max(1, Math.round(e.stats.hp * .18)), this.shownHp[0] = e.mon.hp), 
        this.lowHpCued = !1, this.battleBanner = `疲憊：生命低於四分之一。補血超過四分之一後會恢復。`, this.battleBannerMs = 4e3, 
        this.render();
    }
    debugPolish() {
        this.battle || this.debugBattle(10, 4), this.lines = [], this.presenting = !1, this.beatHold = 0;
        let e = this.battle?.sides[1].party[0], t = this.battle?.sides[0].party[this.battle.sides[0].active];
        e && (e.status = `burn`, e.mon.hp = Math.max(1, Math.round(e.stats.hp * .16)), this.shownHp[1] = e.mon.hp), 
        t && (t.status = `chill`, this.shownExp = Math.round((t.mon.exp || 4) * .6)), this.battleBanner = `效果極佳！`, 
        this.battleBannerMs = 4e3, this.lowHpCued = !1, this.render();
    }
    primeCatch() {
        let e = this.battle?.sides[1].party[0];
        if (e && this.battle) {
            e.mon.hp = 1;
            for (let e = 1; e < 8e3; e++) {
                let [t] = z(e);
                if (t < .12) {
                    this.battle.rng = e;
                    break;
                }
            }
        }
    }
}, w1 = document.querySelector(`#app`);

if (!w1) throw Error(`missing app`);

w1.innerHTML = `\n  <div class="stage" id="stage" data-mode="title">\n    <canvas id="view" width="1280" height="720"></canvas>\n    <div class="hud">\n      <header><strong id="title"></strong><span id="place"></span></header>\n      <div class="toptools">\n        <button type="button" class="dexlink" id="dexopen" hidden>圖鑑</button>\n        <button type="button" class="phoneopen" id="phoneopen" hidden>\n          <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="18.2" r="0.9" fill="currentColor"/><path d="M10 5.2h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>\n          <span>手機</span>\n        </button>\n        <div id="toolfold">\n          <button type="button" id="toolopen" aria-expanded="false">工具</button>\n          <div id="toolbody" hidden>\n            <button type="button" id="steps">腳步聲：開</button>\n            <button type="button" data-act="solo-chat">聊天</button>\n          </div>\n          <button type="button" id="sound">一鍵靜音</button>\n        </div>\n      </div>\n      <div id="log"></div>\n      <div id="itemgain" hidden></div>\n      <div id="speeddock" hidden></div>\n      <div id="panel"></div>\n      <div id="party"></div>\n      <div id="hotbar" hidden></div>\n      <div id="dpad" aria-label="方向鍵">\n        <button type="button" data-dir="up">上</button>\n        <button type="button" data-dir="left">左</button>\n        <button type="button" data-dir="right">右</button>\n        <button type="button" data-dir="down">下</button>\n      </div>\n      <button type="button" id="act">互動</button>\n      <div id="worldacts">\n        <button type="button" id="skillbtn" hidden>夥伴技</button>\n        <button type="button" id="ridebtn" hidden>騎乘</button>\n        <button type="button" id="runbtn" hidden>步行</button>\n      </div>\n      <button type="button" id="phonefab" hidden>\n        <svg viewBox="0 0 24 24" aria-hidden="true"><rect x="7" y="2.5" width="10" height="19" rx="2.2" fill="none" stroke="currentColor" stroke-width="1.8"/><circle cx="12" cy="18.2" r="0.9" fill="currentColor"/><path d="M10 5.2h4" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/></svg>\n        <span>手機</span>\n      </button>\n      <div id="prompt"></div>\n      <div id="chatdock" hidden></div>\n    </div>\n    <div id="loadgate" hidden>\n      <div class="loadcard">\n        <strong>《伴途》</strong>\n        <div class="loadbar"><i id="loadfill"></i></div>\n        <p id="loadpct">0%</p>\n        <p id="loadstatus">正在更新遊戲資源…</p>\n        <p class="loadhint">地圖與夥伴準備好後，就會自動出發。</p>\n        <p id="loadfail" hidden>連線不穩，部分圖檔未下載完成</p>\n        <button type="button" id="loadretry" hidden>重新下載資源</button>\n      </div>\n    </div>\n  </div>`;


var T1 = new URLSearchParams(location.search).get(`slot`) || `1`, $ = e => {
    let t = document.querySelector(e);
    if (!t) throw Error(e);
    return t;
}, E1 = new C1({
    stage: $(`#stage`),
    title: $(`#title`),
    place: $(`#place`),
    canvas: $(`#view`),
    log: $(`#log`),
    panel: $(`#panel`),
    hotbar: $(`#hotbar`),
    party: $(`#party`),
    prompt: $(`#prompt`),
    chat: $(`#chatdock`)
}, T1);

C45.install(E1,Zc); installV44(E1); E1.start(), $(`#dexopen`).addEventListener(`click`, e => {
    e.stopPropagation(), P(), E1.openDex();
});

var D1 = e => {
    e.stopPropagation(), P(), E1.openPhone();
};

$(`#phoneopen`).addEventListener(`click`, D1), $(`#phonefab`).addEventListener(`click`, D1);

var O1 = $(`#sound`), k1 = $(`#steps`), A1 = () => {
    O1.textContent = Nt() ? `取消靜音` : `一鍵靜音`, O1.setAttribute(`aria-pressed`, Nt() ? `true` : `false`), 
    k1.textContent = Lt() ? `腳步聲：開` : `腳步聲：關`, k1.setAttribute(`aria-pressed`, Lt() ? `true` : `false`);
};

A1(), _t(A1), O1.addEventListener(`click`, e => {
    e.stopPropagation(), P(), It(), A1();
}), k1.addEventListener(`click`, e => {
    e.stopPropagation(), P(), zt(), A1();
}), $(`#toolbody`)?.addEventListener(`click`, e => {
    let t = e.target.closest(`button`);
    t?.dataset.act && E1.runAct(t.dataset.act, t.dataset.arg ?? ``);
});

var j1 = $(`#toolopen`), M1 = $(`#toolbody`);

j1.addEventListener(`click`, e => {
    e.stopPropagation();
    let t = M1.hidden;
    M1.hidden = !t, j1.setAttribute(`aria-expanded`, t ? `true` : `false`);
}), window.addEventListener(`pointerdown`, () => P(), {
    once: !0
}), window.addEventListener(`touchstart`, () => P(), {
    once: !0,
    passive: !0
}), window.addEventListener(`touchend`, () => P(), {
    once: !0
}), window.addEventListener(`keydown`, () => P(), {
    once: !0
});
const map45=new URL(location.href).searchParams.get('world');
if(/^[WI]\d{2}$/.test(map45))E1.openWorld45(map45);

else {
 const entry46=new URL(location.href),mode=entry46.searchParams.get('mode');
 if(['world','single','online'].includes(mode)){
   entry46.searchParams.delete('mode');
   try{history.replaceState(null,'',entry46)}catch{}
   E1.onAct(mode==='world'?'field-v45':mode==='online'?'online-plan':'single')
 }
}
