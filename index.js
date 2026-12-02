require('dotenv').config();
const fs = require('fs');

const readline = require('readline');
const rl = readline.createInterface(process.stdin, process.stdout);

const logChannels = [process.env.LOG2];

rl.prompt('> ')

rl.on('line', async l => {
    const result = eval(l);
    console.log(result);
    logChannels.forEach(ch => {
        try {
            cl.channels.cache.get(ch).send({
                embeds: [
                    new EmbedBuilder()
                        .setTitle(`💻 Console Command entered`)
                        .setDescription(`
\`\`\`
> ${l}                
\`\`\`
                `)
                        .setColor('#33ff00')
                        .setFooter({ text: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}` })
                ]
            })
        } catch (error) {
            console.log(`Failed to log "${l}"`)
            queues.errors.push(errorEmbed({ id: '0', globalName: 'System', username: 'system' }, {id: 'SYSTEM'} , 'readlineLog', 'system action', error));
        }
    });
});

const { editjson, readjson, make, del, edit, read } = require('./fileManager.js');
const { CFMap, CFPlayer, CFServer } = require('./cf/classes.js');
const { register } = require('./cf/register.js'); 
const WawaUtils = require('@set399/wawautils');
    // DB Deposit
    let db = {};
    let names = {};
    (async () => {
        db = await readjson('./db.json');
        console.log(`[DB] Loaded db.json (length: ${JSON.stringify(db).length})`);
        names = await readjson('./names.json');
        console.log(`[DB] Loaded names.json (length: ${JSON.stringify(names).length})`);
        console.log(`[0;90mThere are [0;32m${Object.keys(db).length}[0;90m users registered`);
        setInterval(async () => {
            try {
                await editjson('./db.json', db);
                await editjson('./names.json', names);
                console.log(`Deposited DB with into db.json and names.json
db.json length: ${JSON.stringify(db).length}
names.json length: ${JSON.stringify(names).length}
    `);

            } catch (error) {
                return console.error(error);
                queues.errors.push(errorEmbed({ id: '0', globalName: 'System', username: 'system' }, { id: 'SYSTEM' }, 'dbDeposit', 'system action', error));
            }
        }, 20000);
        // console.log(JSON.stringify(db));
    })();


let editors = {};
let servers = new Map();
let currentGame = {};
let inGame = new Set();

    function racc(int) { // Resolve account type
        if (int == 0 || int == undefined || !int || int == null) {
            return 'NON-EXISTENT'
        } else if (int == 1) {
            return 'PLAYER'
        } else if (int == 2) {
            return 'VERIFIED'
        } else if (int == -1) {
            return 'BLACKLISTED'
        } else if (int == 3) {
            return 'STAFF'
        } else {
            return 'CUSTOM'
        }
    }
const allowRegex = /[^a-zA-Z0-9_-]/g;

const textures = {
    EMPTY: '<:e_:1337418328875991092>',
    WOOD: '🟫',
    WOOD_U: '🟫',
    LEAF: '🟩',
    LEAF_U: '🟩',
    STONE: '<:ro:1337424806399709265>',
    STONE_U: '<:ro:1337424806399709265>',
    CACTUS: '🌵',
    CACTUS_U: '🌵',
    SAND: '🟨',
    SAND_U: '🟨',
    ICE: '<:ic:1337714434227048449>',
    ICE_U: '<:ic:1337714434227048449>',
    STEEL: '<:st:1337806342714298420>',
    STEEL_U: '<:st:1337806342714298420>',
    OBSIDIAN: '🟪',
    OBSIDIAN_U: '🟪',
    CROWN1: '<:cr:1117868600976478299>',
    CROWN2: '<:cr:1117868600976478299>',
    SPAWNPOINT1: '<:spawnpoint1:1565142053405327461>',
    SPAWNPOINT2: '<:spawnpoint2:1565142010761969724>',
    invalid: '<:invalid:1337424671171412000>',
};
    const icons = {
        xp: '<:xp:1048892841465741372>',
        coin: '<:coin:1047983261512642650>',
        gem: '<:gem:1047983268491960392>',
        lvl1: '<:lvl1:1519741006982021220>',
        lvl5: '<:lvl5:1519741033255145617>',
        lvl10: '<:lvl10:1519741055283494913>',
        lvl15: '<:lvl15:1519741078327132170>',
        lvl20: '<:lvl20:1519741099042803773>',
        lvl30: '<:lvl30:1519741122585301154>',
        lvl40: '<:lvl40:1519741147377963128>',
        lvl50: '<:lvl50:1519741168605200587>',
        lvl60: '<:lvl60:1519741194857353319>',
        lvl70: '<:lvl70:1519741221688447188>',
        lvl80: '<:lvl80:1519741249836421170>',
        lvl90: '<:lvl90:1519741278122676256>',
        lvl100: '<a:lvl100:1519741302076346459>',
        verified: '<a:verified:1047983275383214191>',
        anonmode: '<a:anonmode:1047983271545426023>',
        mod: '<:mod1:1047983257557409813>',
        mod2: '<:mod2:1047983259453231134>',
        challenger1: '<:challenger_badge1:975316703560990760>',
        challenger2: '<:challenger_badge2:975316703691018250>',
        challenger3: ':star:',
        challenger4: '<:challenger_badge4:975316703368060969>',
        crafter: '<a:diamond:1047983266357055578>',
        commonbox: '<:commonbox:1048689265900527686>',
        goodbox: '<:goodbox:1048689316542558260>',
        epicbox: '<:epicbox:1048689356614942892>',
        legendarybox: '<:legendarybox:1048689380124000346>',
        mythicbox: '<:mythicbox:1048689408431374426>',
        darkbluecolor: '<:darkbluecolor:1523432962706772127>',
        mintycolor: '<:mintycolor:1523433011620741120>',
        pinkcolor: '<:pinkcolor:1523432979333124187>',
        github: '<:github:1535982911533097082>'
    };
    const skins = {
        default: '😀',
        default2: '😃',
        constructionworker: '👷',
        farmer: '👨‍🌾',
        sweating: '😅',
        holdingtears: '🥹',
        grin: '😁',
        joy: '😂',
        rofl: '🤣',
        snail: '🐌',
        beetle: '🪲',
        cricket: '🦗',
        halo: '😇',
        sunglasses: '😎',
        suspicious: '🧐',
        sauropod: '🦕',
        orangutan: '🦧',
        parrot: '🦜',
        swan: '🦢',
        chipmunk: '🐿️',
        nerd: '🤓',
        raisedeyebrow: '🤨',
        coldface: '🥶',
        imp: '😈',
        pumpkin: '🎃',
        turkey: '🦃',
        dodo: '🦤',
        flamingo: '🦩',
        crocodile: '🐊',
        beaver: '🦫',
        flushed: '😳',
        cowboy: '🤠',
        skull: '💀',
        alien: '👽',
        robot: '🤖',
        turtle: '🐢',
        dog: '🐕',
        cat: '🐈',
        rat: '🐀',
        peacock: '🦚',
        chicken: '🐓',
        rich: '🤑',
        killermouse: '🐁',
        spaceinvader: '👾',
        catfemoby: '<:catfemoby:1520508020163870730>',
        femoby: '<:femoby:1520508179023134933>',
        rgbchicken: '<a:rgbchicken:1091024982966026350>'
    };
    const skinNames = {
        default: 'Default',
        default2: 'Default 2',
        constructionworker: 'Construction Worker',
        farmer: 'Farmer',
        sweating: 'Sweating',
        holdingtears: 'Holding Back Tears',
        grin: 'Grin',
        joy: 'Bad Laughing Emoji',
        rofl: 'ROFL',
        snail: 'Snail',
        beetle: 'Beetle',
        cricket: 'Cricket',
        halo: 'Halo',
        sunglasses: 'Sunglasses',
        suspicious: 'Suspicious',
        sauropod: 'Sauropod',
        orangutan: 'Orangutan',
        parrot: 'Parrot',
        swan: 'Swan',
        chipmunk: 'Chipmunk',
        nerd: 'Nerd',
        raisedeyebrow: 'Raised Eyebrow',
        coldface: 'Cold Face',
        imp: 'Imp',
        pumpkin: 'Pumpkin',
        turkey: 'Turkey',
        dodo: 'Dodo',
        flamingo: 'Flamingo',
        crocodile: 'Crocodile',
        beaver: 'Beaver',
        flushed: 'Flushed',
        cowboy: 'Cowboy',
        skull: 'Skull',
        alien: 'Alien',
        robot: 'Robot',
        turtle: 'Turtle',
        dog: 'Dog',
        cat: 'Cat',
        rat: 'Rat',
        peacock: 'Peacock',
        chicken: 'Chicken',
        rich: 'Rich',
        killermouse: 'Killer Mouse',
        spaceinvader: 'Space Invader',
        catfemoby: 'Cat Femoby',
        femoby: 'Femoby',
        rgbchicken: 'RGB Chicken'
};



    const blockHp = {
        LEAF: 50,
        SAND: 150,
        WOOD: 200,
        CACTUS: 225,
        STONE: 300,
        ICE: 400,
        STEEL: 500,
        OBSIDIAN: 1000,
        CROWN1: 200,
        CROWN2: 200,
        LEAF_U: 10000,
        SAND_U: 10000,
        WOOD_U: 10000,
        CACTUS_U: 10000,
        STONE_U: 10000,
        ICE_U: 10000,
        STEEL_U: 10000,
        OBSIDIAN_U: 10000,
        EMPTY: 0
    }


    function inboxSend(user, message, author) {
        if (!user.inbox || !user || !message || !author) return;
        if (user.inbox.length >= 5) return user.inboxFails++;
        return user.inbox.push({ts: Date.now(), author: author, text: message});
    }

    function healthStatus(health, maxHealth) {
        const hpPercentage = (health / maxHealth) * 100;
        /*
    HP TABLEEEE:
    
    X - 0%
    Red - 1%-25%
    Orange - 26%-50%
    Yellow - 51-75%
    Green - 76-100%
        */
        if (hpPercentage < 1) {
            return `❌`;
        } else if (hpPercentage <= 25 && hpPercentage > 0) {
            return `🟥`;
        } else if (hpPercentage <= 50 && hpPercentage >= 26) {
            return `🟧`;
        } else if (hpPercentage <= 75 && hpPercentage >= 51) {
            return `🟨`;
        } else if (hpPercentage > 75) {
            return `🟩`;
        } else {
            return `❓`;
        }
    }

    function stateText(player) {
        if (player == 'player1') {
            if (demoServer.player1.state == 'ALIVE') {
                return `${demoServer.player1.health}/${demoServer.player1.maxHealth} :hearts:`;
            } else if (demoServer.player1.state == 'RESPAWNING') {
                return 'Respawning :timer:'
            } else {
                return `Dead :skull:`;
            }
        } else if (player == 'player2') {
            if (demoServer.player2.state == 'ALIVE') {
                return `${demoServer.player2.health}/${demoServer.player2.maxHealth} :hearts:`;
            } else if (demoServer.player2.state == 'RESPAWNING') {
                return 'Respawning :timer:'
            } else {
                return `Dead :skull:`;
            }
        } else {
            return new Error('Invalid player specified for stateText(...) function');
        }
    };

const embedColors = {
    red: '#ff0000',
    orange: '#ff5500',
    yellow: '#ffd000',
    green: '#4dff00',
    minty: '#93ed87',
    blue: '#57aade',
    darkblue: '#0800ff',
    black: '#000000',
    white: '#ffffff',
    pink: '#f0a8ea'
};

function displayEmbedColor(color) {
    if (color == embedColors.red) return `:red_square: Red`;
    if (color == embedColors.orange) return `:orange_square: Orange`;
    if (color == embedColors.yellow) return `:yellow_square: Yellow`;
    if (color == embedColors.green) return `:green_square: Green`;
    if (color == embedColors.minty) return `${icons.mintycolor} Mint Green`;
    if (color == embedColors.blue) return `:blue_square: Blue`;
    if (color == embedColors.darkblue) return `${icons.darkbluecolor} Dark Blue`;
    if (color == embedColors.black) return `:black_large_square: Black`;
    if (color == embedColors.white) return `:white_large_square: White`;
    if (color == embedColors.pink) return `${icons.pinkcolor} Pink`;
    return `Invalid color`;
}
function currentEmbedColorButtonStyle(current, color) {
    if (color == current) return 'Success';
    return 'Secondary';
}
function currentEmbedColorButtonDisableBool(current, color) {
    return color == current;
}

    function displayBadge(id, tier) {
        if (tier == 0) return '';
        if (id == 'verified' && tier == 1) return icons.verified;
        if (id == 'mod' && tier == 1) return icons.mod;
        if (id == 'mod' && tier == 2) return icons.mod2;
        if (id == 'crafter' && tier == 1) return icons.crafter;
        if (id.startsWith('challenger') && tier > 0) return icons[`challenger${tier}`];
        return '';
    }
function displayBadgeText(id, tier) {
    if (tier == 0) return '';
    if (id == 'verified' && tier == 1) return `${icons.verified} **Verified**\n`;
    if (id == 'mod' && tier == 1) return `${icons.mod} **Moderator**\n`;
    if (id == 'mod' && tier == 2) return `${icons.mod2} **Head Moderator**\n`;
    if (id == 'crafter' && tier == 1) return `${icons.crafter} **Crafter**\n`;
    if (id.startsWith('challenger') && tier > 0) {
        let icon = icons[`challenger${tier}`];
        return `${icon} **Challenger [Tier ${tier}]**\n`;
    }
    return '';
}
    function getXp(level) {
        if (level < 1) return -1;
        return (50 * Math.pow(level, 2)) - 50 * level;
    }
    function getLevel(xp) {
        if (xp < 0 || isNaN(xp)) return { level: 1, progress: 0, required: 0 };
        const level = Math.floor((50 + Math.sqrt(2500 + 200 * xp)) / 100);
        const progress = xp - getXp(level);
        const required = getXp(level + 1) - getXp(level);
        return { level: level, progress: progress, required: required };
    }
    function displayProgress(percentage) {
        if (percentage < 1 || percentage > 100) return `⬜⬜⬜⬜⬜`;
        if (percentage > 0 && percentage <= 20) return `🟦⬜⬜⬜⬜`;
        if (percentage >= 21 && percentage <= 40) return `🟦🟦⬜⬜⬜`;
        if (percentage >= 41 && percentage <= 60) return `🟦🟦🟦⬜⬜`;
        if (percentage >= 61 && percentage <= 80) return `🟦🟦🟦🟦⬜`;
        if (percentage > 81) return `🟦🟦🟦🟦🟦`;
    }

const skinRarities = {
    common: ['sweating', 'holdingtears', 'grin', 'joy', 'rofl', 'snail', 'beetle', 'cricket'],
    good: ['halo', 'sunglasses', 'suspicious', 'sauropod', 'orangutan', 'parrot', 'swan', 'chipmunk'],
    epic: ['nerd', 'raisedeyebrow', 'coldface', 'imp', 'pumpkin', 'turkey', 'dodo', 'flamingo', 'crocodile', 'beaver'],
    legendary: ['flushed', 'cowboy', 'skull', 'alien', 'robot', 'turtle', 'dog', 'cat', 'rat', 'peacock', 'chicken'],
    mythic: ['rich', 'killermouse', 'spaceinvader', 'catfemoby', 'femoby', 'rgbchicken']
};
const rarityOfSkin = {
    default: 'default',
    default2: 'default',
    constructionworker: 'default',
    farmer: 'default',
    sweating: 'common',
    holdingtears: 'common',
    grin: 'common',
    joy: 'common',
    rofl: 'common',
    snail: 'common',
    beetle: 'common',
    cricket: 'common',
    halo: 'good',
    sunglasses: 'good',
    suspicious: 'good',
    sauropod: 'good',
    orangutan: 'good',
    parrot: 'good',
    swan: 'good',
    chipmunk: 'good',
    nerd: 'epic',
    raisedeyebrow: 'epic',
    coldface: 'epic',
    imp: 'epic',
    pumpkin: 'epic',
    turkey: 'epic',
    dodo: 'epic',
    flamingo: 'epic',
    crocodile: 'epic',
    beaver: 'epic',
    flushed: 'legendary',
    cowboy: 'legendary',
    skull: 'legendary',
    alien: 'legendary',
    robot: 'legendary',
    turtle: 'legendary',
    dog: 'legendary',
    cat: 'legendary',
    rat: 'legendary',
    peacock: 'legendary',
    chicken: 'legendary',
    rich: 'mythic',
    killermouse: 'mythic',
    spaceinvader: 'mythic',
    catfemoby: 'mythic',
    femoby: 'mythic',
    rgbchicken: 'mythic',

};

const rarityIcons = {
    default: '❓',
    common: '🟩',
    good: '🟦',
    epic: '🟪',
    legendary: '🟨',
    mythic: '🟥'
};
const lootboxChances = {
    common: { common: 70, good: 20, epic: 10 },
    good: { common: 30, good: 50, epic: 15, legendary: 5 },
    epic: { common: 10, good: 15, epic: 65, legendary: 10 },
    legendary: { common: 5, good: 5, epic: 10, legendary: 73, mythic: 7 },
    mythic: { common: 0, good: 5, epic: 5, legendary: 10, mythic: 80 }
};
let lootboxRolls = {
    common: [],
    good: [],
    epic: [],
    legendary: [],
    mythic: []
};
Object.keys(lootboxChances).forEach(tier => {
    Object.keys(lootboxChances[tier]).forEach(rarity => {
        for (var i = 0; i < lootboxChances[tier][rarity]; i++) {
            lootboxRolls[tier].push(rarity);
        };
    });
});
    function roll(id) {
        if (!['common', 'good', 'epic', 'legendary', 'mythic'].includes(id)) return new Error('roll(...): Invalid box ID specified');
        const rarity = lootboxRolls[id][Math.floor(Math.random() * lootboxRolls[id].length)];
        return { skin: skinRarities[rarity][Math.floor(Math.random() * skinRarities[rarity].length)], rarity: rarity };
};

const skinPrices = {
    default: 0,
    default2: 0,
    constructionworker: 0,
    farmer: 0,
    
    sweating: 100,
    holdingtears: 150,
    grin: 300,
    joy: 400,
    rofl: 500,
    snail: 600,
    beetle: 800,
    cricket: 1000,
    halo: 1200,
    sunglasses: 1500,
    suspicious: 1550,
    sauropod: 1600,
    orangutan: 1650,
    parrot: 1900,
    swan: 2100,
    chipmunk: 2500,
    nerd: 3000,
    raisedeyebrow: 3200,
    coldface: 3250,
    imp: 3333,
    pumpkin: 3400,
    turkey: 3500,
    dodo: 3600,
    flamingo: 3850,
    crocodile: 3900,
    beaver: 3900,
    flushed: 4000,
    cowboy: 4050,
    skull: 4100,
    alien: 4200,
    robot: 4400,
    turtle: 5000,
    dog: 6000,
    cat: 6000,
    rat: 6000,
    peacock: 7000,
    chicken: 7500,
    rich: 10000,
    killermouse: 11000,
    spaceinvader: 12000,
    catfemoby: 30000,
    femoby: 30000,
    rgbchicken: 100000
};
function inventoryDisplay(sk, count) {
    if (count > 0) {
        return `${rarityIcons[rarityOfSkin[sk]]} | ${skins[sk]} **${skinNames[sk]}** - \`${count}x\` (${skinPrices[sk]} ${icons.coin})\n`
    } else {
        return '';
    }
}
function gemSellDisplay(skin) {
    if (skin == 'rich' || skin == 'killermouse') return ` and **3** ${icons.gem}`;
    if (skin == 'spaceinvader') return ` and **4** ${icons.gem}`;
    if (skin == 'femoby' || skin == 'catfemoby') return ` and **10** ${icons.gem}`;
    if (skin == 'rgbchicken') return ` and **30** ${icons.gem}`;
    return ``;
}
const challengeRewards = {
    fistkills5: { coins: 100, xp: 100, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    fistkills10: { coins: 200, xp: 200, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    fistkills20: { coins: 400, xp: 400, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    fistkills30: { coins: 600, xp: 600, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    crowns15: { coins: 100, xp: 100, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    crowns30: { coins: 200, xp: 200, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    crowns50: { coins: 400, xp: 400, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    crowns100: { coins: 800, xp: 800, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    winstreak3: { coins: 300, xp: 350, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    winstreak5: { coins: 600, xp: 600, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    winstreak7: { coins: 800, xp: 800, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    winstreak10: { coins: 1600, xp: 1600, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    blocks100: { coins: 500, xp: 500, lootboxes: { common: 0, good: 1, epic: 0, legendary: 0, mythic: 0 } },
    blocks250: { coins: 1250, xp: 1250, lootboxes: { common: 0, good: 0, epic: 1, legendary: 0, mythic: 0 } },
    blocks500: { coins: 2500, xp: 2500, lootboxes: { common: 0, good: 0, epic: 2, legendary: 0, mythic: 0 } },
    blocks1000: { coins: 5000, xp: 5000, lootboxes: { common: 0, good: 0, epic: 3, legendary: 1, mythic: 0 } },
    gamekills10: { coins: 200, xp: 300, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    gamekills12: { coins: 240, xp: 360, lootboxes: { common: 0, good: 1, epic: 0, legendary: 0, mythic: 0 } },
    gamekills15: { coins: 300, xp: 400, lootboxes: { common: 0, good: 1, epic: 0, legendary: 0, mythic: 0 } },
    gamekills20: { coins: 500, xp: 500, lootboxes: { common: 0, good: 3, epic: 0, legendary: 0, mythic: 0 } },
    killstreak5: { coins: 100, xp: 150, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    killstreak6: { coins: 120, xp: 175, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    killstreak7: { coins: 150, xp: 200, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    killstreak8: { coins: 200, xp: 250, lootboxes: { common: 0, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    nodefwins5: { coins: 500, xp: 500, lootboxes: { common: 1, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    nodefwins10: { coins: 1000, xp: 1000, lootboxes: { common: 1, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    nodefwins15: { coins: 100, xp: 100, lootboxes: { common: 2, good: 0, epic: 0, legendary: 0, mythic: 0 } },
    toolwins1: { coins: 400, xp: 400, lootboxes: { common: 0, good: 1, epic: 0, legendary: 0, mythic: 0 } },
    toolwins3: { coins: 1200, xp: 1200, lootboxes: { common: 0, good: 0, epic: 0, legendary: 1, mythic: 0 } },
    tier1: { coins: 2000, xp: 2000, lootboxes: { common: 0, good: 0, epic: 0, legendary: 1, mythic: 0 } },
    tier2: { coins: 5000, xp: 5000, lootboxes: { common: 0, good: 0, epic: 2, legendary: 2, mythic: 0 } },
    tier3: { coins: 10000, xp: 10000, lootboxes: { common: 0, good: 3, epic: 3, legendary: 3, mythic: 0 } },
    tier4: { coins: 25000, xp: 25000, lootboxes: { common: 0, good: 0, epic: 5, legendary: 4, mythic: 4 } },
}
const challengeEmbedColors = {
    tier1: '#382f26',
    tier2: '#3f414a',
    tier3: '#edc02d',
    tier4: '#2dedea'
};
function challengeDisplay(name, count) {
    if (count < 1) return ``;
    if (name.startsWith('fistkills')) {
        const count = name.split('fistkills')[1];
        return `:fist: **Get ${count} Fist kills**`;
    };
    if (name.startsWith('crowns')) {
        const count = name.split('crowns')[1];
        return `${textures.CROWN1} **Destroy ${count} crowns**`;
    };
    if (name.startsWith('winstreak')) {
        const count = name.split('winstreak')[1];
        return `:crown: **Win ${count} games in a row**`;
    };
    if (name.startsWith('blocks')) {
        const count = name.split('blocks')[1];
        return `:pick: **Destroy ${count} blocks**`;
    };
    if (name.startsWith('gamekills')) {
        const count = name.split('gamekills')[1];
        return `:crossed_swords: **Get ${count} in one game**`;
    };
    if (name.startsWith('killstreak')) {
        const count = name.split('killstreak')[1];
        return `:skull: **Get a ${count} killstreak**`;
    };
    if (name.startsWith('nodefwins')) {
        const count = name.split('nodefwins')[1];
        return `:european_castle: **Win ${count} games without a defense**`;
    };

    if (name.startsWith('toolwins')) {
        const count = name.split('fistkills')[1];
        return `:firecracker: **Win ${count} games using only tools and ability items**`;
    };  
    return `Invalid challenge specifications.`;
}
function challengeRewardDisplay(reward, count) {
    if (count < 1) return ``;
    if (reward == 'coins') return `+${count} ${icons.coin} `;
    if (reward == 'xp') return `+${count} ${icons.xp} `;
    if (reward == 'common') return `+${count} ${icons.commonbox} `;
    if (reward == 'good') return `+${count} ${icons.goodbox} `;
    if (reward == 'epic') return `+${count} ${icons.epicbox} `;
    if (reward == 'legendary') return `+${count} ${icons.legendarybox} `;
    if (reward == 'mythic') return `+${count} ${icons.mythicbox}`;
    return `Invalid rewards.`;
}
function challengeTierRewardDisplay(reward, count) {
    if (count < 1) return ``;
    if (reward == 'coins') return `> ${count} Coins ${icons.coin}\n`;
    if (reward == 'xp') return `> ${count} XP ${icons.xp}\n`;
    if (reward == 'common') return `> ${count} Common Lootboxes ${icons.commonbox}\n`;
    if (reward == 'good') return `> ${count} Good Lootboxes ${icons.goodbox}\n`;
    if (reward == 'epic') return `> ${count} Epic Lootboxes ${icons.epicbox}\n`;
    if (reward == 'legendary') return `> ${count} Legendary Lootboxes ${icons.legendarybox}\n`;
    if (reward == 'mythic') return `> ${count} Mythic Lootboxes ${icons.mythicbox}`;
    return `Invalid rewards.`;
}
function challengeStatus(progress, required) {
    if (progress < required) return '❌';
    if (progress >= required) return '✅';
}
function challengeWholeDisplay(challenge, progress, required) {
    if (required < 1) return ``;
    return `> ${challengeStatus(progress, required)} | \`${progress}/${required}\` | ${challengeDisplay(challenge)} | ${challengeRewardDisplay('coins', challengeRewards[challenge].coins)}${challengeRewardDisplay('xp', challengeRewards[challenge].xp)}${challengeRewardDisplay('common', challengeRewards[challenge].lootboxes.common)}${challengeRewardDisplay('good', challengeRewards[challenge].lootboxes.good)}${challengeRewardDisplay('epic', challengeRewards[challenge].lootboxes.epic)}${challengeRewardDisplay('legendary', challengeRewards[challenge].lootboxes.legendary)}${challengeRewardDisplay('mythic', challengeRewards[challenge].lootboxes.mythic)}\n`;
}

function challengeCountForTierRequired(id) {
    const user = db[id];
    let i = 0;
    Object.keys(user.currentChallengeRequirements).forEach(challenge => {
        if (user.currentChallengeRequirements[challenge] > 1) i++;
    });
    return i;
}
function challengeCountForTierProgress(id) {
    const user = db[id];
    let i = 0;
    Object.keys(user.currentChallengeProgress).forEach(challenge => {
        if (user.currentChallengeProgress[challenge] > 1) i++;
    });
    return i;
}
function settingsAnonModeDisplay(verifiedStatus) {
    if (verifiedStatus) return `:detective: **Anonymous Mode** - Hide your identity against your opponents in-game`;
    if (!verifiedStatus) return `~~:lock: **Anonymous Mode** - Hide your identity against your opponents in-game~~ *(Requires ${icons.verified} **Verified** badge)*`;
    return ``;
}
function settingsLevelIconUnlockDisplay(icon, level) {
    if (level < icon) return `🔒`;
    if (level >= icon) return icons['lvl' + icon];
}
function settingsLevelIconUnlockBool(icon, level) {
    if (level < icon) return true;
    if (level >= icon) return false;
}
function settingsLevelIconUnlockButtonStyle(icon, level) {
    if (level < icon) return 'Secondary';
    if (level >= icon) return 'Success';
}
function gamemodeDisplayIcon(gamemode) { 
    if (gamemode == 'CLASSIC') return `⚔`;
}
function gamemodeDisplay(gamemode) {
    if (gamemode == 'CLASSIC') return `Classic`;
}
function mapDisplayIcon(map) {
    if (map == 'Ground') return `🏕`;
    if (map == 'Bridge') return `🌉`;
    if (map == 'Desert') return `🏜`;
    return `🗺`;
}
const requestCategory = {
    userchange: 'Username Change',
    verification: 'Request Verification',
    report: 'Report a Player',
    appeal: 'Ban Appeal',
    map: 'Submit Official Map',
    feature: 'Suggest a Feature',
    github: 'Claim GitHub Reward',
    whitelist: 'Whitelist a new account',
    transfer: 'Transfer progress',
    other: 'Other'
};
const devPing = ['userchange', 'map', 'feature', 'github', 'whitelist', 'transfer'];
const lootboxPrices = {
    commonbox: 500,
    common: 500,
    goodbox: 1500,
    good: 1500,
    epicbox: 3000,
    epic: 3000,
    legendarybox: 6000,
    legendary: 6000
};
const lootboxNames = {
    commonbox: 'Common Lootbox',
    common: 'Common Lootbox',
    goodbox: 'Good Lootbox',
    good: 'Good Lootbox',
    epicbox: 'Epic Lootbox',
    epic: 'Epic Lootbox',
    legendarybox: 'Legendary Lootbox',
    legendary: 'Legendary Lootbox',
    mythicbox: 'Mythic Lootbox',
    mythic: 'Mythic Lootbox'
};
const lootboxEmojis = {
    commonbox: icons.commonbox,
    common: icons.commonbox,
    goodbox: icons.goodbox,
    good: icons.goodbox,
    epicbox: icons.epicbox,
    epic: icons.epicbox,
    legendarybox: icons.legendarybox,
    legendary: icons.legendarybox,
    mythic: icons.mythicbox,
    mythicbox: icons.mythicbox
};


    const EventEmitter = require('events');
    const dominoUpdater = new EventEmitter();
    const { EmbedBuilder, ActionRowBuilder, ButtonBuilder, Client, WebhookClient, GatewayIntentBits, ModalBuilder, TextInputBuilder, LabelBuilder, MessageFlags, AttachmentBuilder } = require('discord.js');
    const cl = new Client({ intents: [GatewayIntentBits.Guilds, GatewayIntentBits.MessageContent, GatewayIntentBits.GuildMembers, GatewayIntentBits.GuildMessages] })

const wh = {
    commands: new WebhookClient({ url: process.env.WH_COMMANDS }),
    games: new WebhookClient({ url: process.env.WH_GAMES }),
    frames: new WebhookClient({ url: process.env.WH_FRAMES }),
    interactions: new WebhookClient({ url: process.env.WH_INTERACTIONS }),
    errors: new WebhookClient({ url: process.env.WH_ERRORS }),
    whitelist: new WebhookClient({ url: process.env.WH_WHITELIST })
};
const whColors = {
    commands: 'Green',
    games: 'Blue',
    frames: 'Blue',
    interactions: 'Green',
    errors: 'Red',
    whitelist: 'No'
};

let queues = {
    commands: [],
    games: [],
    frames: [],
    interactions: [],
    errors: [],
    whitelist: []
};

setInterval(() => {
    Object.keys(queues).forEach(queue => {
        if (queues[queue].length > 0) {
            const pendingSend = queues[queue].shift();
            wh[queue].send({embeds: [pendingSend]});
        }
    });
}, 1500);

const noAccountEmbed = new EmbedBuilder()
    .setTitle(':no_entry_sign: You do not have an account!')
    .setDescription(`In order to use :european_castle: **Castle Fights** commands, you need to create an account using the \`?register\` command`)
    .setColor('Red')
    .setFooter({ text: 'Create an account using the ?register command!' });
const deletedEmbed = new EmbedBuilder()
    .setTitle(`:no_entry_sign: You have deleted your account!`)
    .setDescription(`Because you have deleted your account, you cannot use any :european_castle: **Castle Fights** interaction commands!
*In order to recover your account, please use the \`?request\` command to submit an account recovery request by putting it in the parameter, i.e. \`?request Months ago I have deleted my account out of boredom and now wish for it back, please recover my account\`*
*Your stats are still saved, but your \`?profile\` has most stats hidden (once you recover your account you will gain all of your old stats back)*
*3 months after your account's deletion, your IGN will be changed and your old name will be unlocked*
`)
    .setColor('Red')
    .setFooter({ text: 'Recover your account using the ?request command!' });
const bannedEmbed = new EmbedBuilder()
    .setTitle(`:no_entry_sign: You are banned from :european_castle: Castle Fights!`)
    .setDescription(`An in-game moderator has banned you from the game, in order to check your ban reason, **use the \`?profile\` command**
You are not able to use any interaction commands, but you can still view player's profiles, etc.
*Your stats still remain, meaning if you get unbanned you will get everything back*
*Bans have a duration commonly specified right inside the reason, if your ban is temporary, you have no choice but to wait it out*
*If you are permanently banned, you will need to ask an in-game moderator for an appeal, you cannot use the \`?request\` command when banned*
`)
    .setColor('Red')
    .setFooter({ text: 'You have been banned!' });
const verifiedEmbed = new EmbedBuilder()
    .setTitle(`:no_entry_sign: You do not have permissions to execute this command!`)
    .setDescription(`
This command requires the ${icons.verified} **Verified** permissions (Account Type \`2\`)! Account types are defined this way:
> ${icons.mod2} **Head Moderator** - \`4\`
> ${icons.mod} **Moderator** - \`3\`
> ${icons.verified} **Verified** - \`2\`
> :bust_in_silhouette: **Regular Player** - \`1\`
> :no_entry_sign: **Deleted/Banned** - \`-1\`/\`-2\`

Your account type does not match the required!
    `)
const modEmbed = new EmbedBuilder()
    .setTitle(`:no_entry_sign: You do not have permissions to execute this command!`)
    .setDescription(`
This command requires the ${icons.mod} **Moderator** permissions (Account Type \`3\`)! Account types are defined this way:
> ${icons.mod2} **Head Moderator** - \`4\`
> ${icons.mod} **Moderator** - \`3\`
> ${icons.verified} **Verified** - \`2\`
> :bust_in_silhouette: **Regular Player** - \`1\`
> :no_entry_sign: **Deleted/Banned** - \`-1\`/\`-2\`

Your account type does not match the required!
    `)
    .setColor('Red')
    .setFooter({ text: `Invalid permissions!!! ;< why try to use mod command wowww` });
const headModEmbed = new EmbedBuilder()
    .setTitle(`:no_entry_sign: You do not have permissions to execute this command!`)
    .setDescription(`
This command requires the ${icons.headmod} **Head Moderator** permissions (Account Type \`3\`)! Account types are defined this way:
> ${icons.mod2} **Head Moderator** - \`4\`
> ${icons.mod} **Moderator** - \`3\`
> ${icons.verified} **Verified** - \`2\`
> :bust_in_silhouette: **Regular Player** - \`1\`
> :no_entry_sign: **Deleted/Banned** - \`-1\`/\`-2\`

Your account type does not match the required!
    `)
    .setColor('Red')
    .setFooter({ text: `Invalid permissions!!! ;< why try to use mod command wowww` });

function errorEmbed(user, channel, actionFull, type, err) {
    const action = actionFull.split(' ')[0];
    return new EmbedBuilder()
        .setTitle(`:no_entry_sign: Error occured on \`${action}\``)
        .setDescription(`
:bust_in_silhouette: **User:** \`@${user.username}\` (${user.globalName}) (<@${user.id}>)
:calendar: **Sent at:** <t:${Math.floor(Date.now() / 1000)}:R>
:channel: **Channel:** <#${channel.id}>
:gear: **Action:** \`${actionFull}\` (${type})
:link: **Error:**
\`\`\`
${err}
\`\`\`
        `)
        .setColor('Red')
        .setFooter({text: `${user.username} failed a ${action} ${type}`})
};

    cl.on('clientReady', () => {
        console.log('[0;32mBot started!');
        cl.user.setActivity(`to the ? prefix`, { type: "LISTENING" });
        logChannels.forEach(id => {
            cl.channels.cache.get(id).send({
                embeds: [
                    new EmbedBuilder()
                        .setTitle(`:white_check_mark: **Bot started!**`)
                        .setDescription(`
\`\`\`ansi
◇ injected env (${Object.keys(process.env).length}) from .env [0;37m// tip: ◈ encrypted .env [www.dotenvx.com]
[DB] Loaded db.json (length: ${JSON.stringify(db).length})
[DB] Loaded names.json (length: ${JSON.stringify(names).length})
[0;90mThere are [0;32m${Object.keys(db).length}[0;90m users registered
[0;32mBot started!
\`\`\`
                `)
                        .setColor('#33ff00')
                        .setFooter({ text: `${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()}` })
                ]
            });
        });
    });
    const commandList = [
        'register',
        'profile',
        'lootboxes',
        'shop',
        'buy',
        'unbox',
        'inventory',
        'equip',
        'sell',
        'usercraft',
        'challenges',
        'settings',
        'verify',
        'unverify',
        'mod',
        'unmod',
        'ban',
        'unban',
        'reqban',
        'requnban',
        'send',
        'dismissinbox',
        'editor',
        'request',
        'whitelist',
        'transfer',
        'inbox',
        'host'
    ];

    cl.on('messageCreate', async (message) => {
        if (message.author.bot) return null;
        for (const command of commandList) { 
            if (message.content.startsWith(`?${command}`)) {
                if (inGame.has(message.channel.id)) {
                    try {
                        message.react('❌');
                    } catch (error) {
                        console.error(`Failed to react to ${message.content} with X at ${message.channel.id}: ${error}`)
                        queues.errors.push(errorEmbed(message.author, message.channel.id, message.content + ' (inGame)', 'reaction', error));
                    }
                    return;
                }
                queues.commands.push(new EmbedBuilder()
                    .setTitle('🤖 Command Executed: `' + command + '`')
                    .setDescription(`
:bust_in_silhouette: **User:** \`@${message.author.username}\` (${message.author.globalName}) (<@${message.author.id}>)
:calendar: **Sent at:** <t:${Math.floor(Date.now() / 1000)}:R>
:link: **Command:**
\`\`\`
${message.content}
\`\`\`
                    `)
                    .setColor(whColors.commands)
                    .setFooter({ text: `?${command} | @${message.author.username} (${message.author.id})` })
                );
                break;
            }
        };
        if (message.content.startsWith('?register')) {
            try {
                if (db[message.author.id] == undefined) {
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':european_castle: Register to Castle Fights')
                                .setDescription(`
* :wave: Hey **${message.author.globalName}**! Welcome to :european_castle: **Castle Fights**! Because the bot uses it's own account system independent of your Discord account, you have to register your own account like this.
* **Please click the button below to create your account and type your name inside the modal that will pop up upon pressing!**
* :warning: **Disclaimer:** The name you enter inside the modal that will pop up after pressing the button is your **Display Name** in game, your actual username that people can interact with you by will be the lowercase version of it where spaces are converted into dashes, i.e. **Castle Fights** -> \`@castle_fights\`
* :exclamation: **You cannot use any other characters in your name other than the __english alphabet letters and numbers__ *(except dashes, \`-\`)* and it must be 2-20 characters long**
`)
                                .setColor(embedColors.blue)
                                .setFooter({text: '?register | Click the button below to register!'})
                        ], components: [
                            new ActionRowBuilder().addComponents(
                                new ButtonBuilder()
                                .setCustomId('register_' + message.author.id)
                                .setLabel('Register')
                                .setEmoji('👤')
                                .setStyle('Success')
                            )
                        ]
                    });
                }
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:no_entry_sign: You are already registered as \`@${db[message.author.id].name}\`!`)
                            .setColor('Red')
                    ]
                });
            } catch (error) {
                return console.error(`Failed to send ?register message at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?profile')) {
            let ign = message.content.split('?profile ')[1];
            if (ign) ign = ign.toLowerCase();
            if (!ign) {
                if (db[message.author.id] == undefined) {
                    try {
                        return message.reply({embeds: [noAccountEmbed]})
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[message.author.id].accountType == -1) {
                    try {
                        const user = db[message.author.id];
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setDescription(`
## :bust_in_silhouette: Profile of ~~${names[user.name].display}~~
### ${icons[`lvl1`]} **Level 0** ${displayProgress(0)} (\`${user.xp}/${user.xp} XP\`)
**Using Skin:** :question_mark: \`None\` (0 ${icons.coin})

:no_entry_sign: You have deleted your account
                        `)
                                    .addFields(
                                        { name: `${icons.xp} **Total XP**`, value: `\`${user.xp} XP\``, inline: true },
                                        { name: `${icons.coin} **Coins**`, value: `\`?\``, inline: true },
                                        { name: `${icons.gem} **Gems**`, value: `\`?\``, inline: true },
                                        { name: ':trophy: **Wins**', value: `\`${user.wins}\``, inline: true },
                                        { name: ':video_game: **Games Played**', value: `\`?\``, inline: true },
                                        { name: ':star: **Winrate**', value: `\`?%\``, inline: true },
                                        { name: `${textures.CROWN1} **Crowns Destroyed**`, value: `\`?\``, inline: true },
                                        { name: `:bust_in_silhouette: **Skins Owned**`, value: `\`?\``, inline: true },
                                        { name: `:moneybag: **Inventory Value**`, value: `\`?\``, inline: true },
                                        { name: ':skull: **Kills**', value: `\`${user.kills}\``, inline: true },
                                        { name: ':skull_crossbones: **Deaths**', value: `\`?\``, inline: true },
                                        { name: ':crossed_swords: **KDR**', value: `\`?\``, inline: true }
                                    )
                                    .setFooter({ text: `?profile | @${user.name} (Player #${user.playerID})` })
                                    .setColor('Red')
                            ]
                        });
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[message.author.id].accountType == -2) {
                    try {
                        const user = db[message.author.id];
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setDescription(`
## :bust_in_silhouette: Profile of ~~${names[user.name].display}~~
### ${icons[`lvl1`]} **Level 0** ${displayProgress(0)} (\`${user.xp}/${user.xp} XP\`)
**Using Skin:** :question_mark: \`None\` (0 ${icons.coin})

:no_entry_sign: You have been banned for:
\`\`\`
${user.disableReason}
\`\`\`
                        `)
                                    .addFields(
                                        { name: `${icons.xp} **Total XP**`, value: `\`${user.xp} XP\``, inline: true },
                                        { name: `${icons.coin} **Coins**`, value: `\`?\``, inline: true },
                                        { name: `${icons.gem} **Gems**`, value: `\`?\``, inline: true },
                                        { name: ':trophy: **Wins**', value: `\`${user.wins}\``, inline: true },
                                        { name: ':video_game: **Games Played**', value: `\`?\``, inline: true },
                                        { name: ':star: **Winrate**', value: `\`?%\``, inline: true },
                                        { name: `${textures.CROWN1} **Crowns Destroyed**`, value: `\`?\``, inline: true },
                                        { name: `:bust_in_silhouette: **Skins Owned**`, value: `\`?\``, inline: true },
                                        { name: `:moneybag: **Inventory Value**`, value: `\`?\``, inline: true },
                                        { name: ':skull: **Kills**', value: `\`${user.kills}\``, inline: true },
                                        { name: ':skull_crossbones: **Deaths**', value: `\`?\``, inline: true },
                                        { name: ':crossed_swords: **KDR**', value: `\`?\``, inline: true }
                                    )
                                    .setFooter({ text: `?profile | @${user.name} (Player #${user.playerID})` })
                                    .setColor('Red')
                            ]
                        })
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else {
                    try {
                        const user = db[message.author.id];
                        if (user.inventory[user.skin] < 1) user.skin = 'default';
                        const level = getLevel(user.xp);
                        let invWorth = 0;
                        Object.keys(user.inventory).forEach(i => {
                            invWorth += user.inventory[i] * skinPrices[i];
                        });
                        let kdr = (user.kills / user.deaths).toFixed(2);
                        let winrate = ((user.wins / user.plays) * 100).toFixed(2);
                        let badgeDescriptions = `${displayBadgeText('mod', user.badges.mod)}${displayBadgeText('verified', user.badges.verified)}${displayBadgeText('challenger', user.badges.challenger)}${displayBadgeText('crafter', user.badges.crafter)}`;
                        if (badgeDescriptions == '') badgeDescriptions = 'This user has no badges.';
                        if (isNaN(kdr)) kdr = 0;
                        if (isNaN(winrate)) winrate = 0;
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setDescription(`
## ${skins[user.skin]} Profile of ${names[user.name].display}${displayBadge('mod', user.badges.mod)}${displayBadge('verified', user.badges.verified)}${displayBadge('challenger', user.badges.challenger)}${displayBadge('crafter', user.badges.crafter)}
### ${icons[`lvl${user.levelIcon}`]} **Level ${level.level}** ${displayProgress(Math.floor((level.progress / level.required) * 100))} (\`${level.progress}/${level.required} XP\`)
**Using Skin:** ${skins[user.skin]} \`${skinNames[user.skin]}\` (${skinPrices[user.skin]} ${icons.coin})
**Account Created:** :calendar: <t:${Math.floor(user.created/1000)}:R>
## **Badges:**
${badgeDescriptions}
                        `)
                                    .addFields(
                                        { name: `${icons.xp} **Total XP**`, value: `\`${user.xp} XP\``, inline: true },
                                        { name: `${icons.coin} **Coins**`, value: `\`${user.coins}\``, inline: true },
                                        { name: `${icons.gem} **Gems**`, value: `\`${user.gems}\``, inline: true },
                                        { name: ':trophy: **Wins**', value: `\`${user.wins}\``, inline: true },
                                        { name: ':video_game: **Games Played**', value: `\`${user.games}\``, inline: true },
                                        { name: ':star: **Winrate**', value: `\`${winrate}%\``, inline: true },
                                        { name: `${textures.CROWN1} **Crowns Destroyed**`, value: `\`${user.crownDestroys}\``, inline: true },
                                        { name: `:bust_in_silhouette: **Skins Owned**`, value: `\`0\``, inline: true },
                                        { name: `:moneybag: **Inventory Value**`, value: `\`${invWorth}\``, inline: true },
                                        { name: ':skull: **Kills**', value: `\`${user.kills}\``, inline: true },
                                        { name: ':skull_crossbones: **Deaths**', value: `\`${user.deaths}\``, inline: true },
                                        { name: ':crossed_swords: **KDR**', value: `\`${kdr}\``, inline: true }
                                    )
                                    .setFooter({ text: `?profile | @${user.name} (Player #${user.playerID})${user.settings.profileviews ? ' | ' + user.profileviews + ' profile views' : ''}` })
                                    .setColor(embedColors[user.settings.embedcolor])
                            ]
                        })
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                }
            } else {
                if (names[ign] == undefined || db[names[ign].id] == undefined) {
                    // doesnt exit
                    try {
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(':no_entry_sign: This user doesn\'t exist!')
                                    .setDescription(`In order to view someone's profile, you must specify their In-Game Name, like so: \`?profile <ign>\`. You cannot use Discord IDs or usernames, you need the same name that they used upon registering to the bot`)
                                    .setColor('Red')
                                    .setFooter({ text: 'Not a valid user | ?profile' })
                            ]
                        });
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[names[ign].id].accountType == -1) {
                    // deleted account
                    try {
                        const user = db[names[ign.toLowerCase()].id];
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setDescription(`
## :bust_in_silhouette: Profile of ~~${names[user.name].display}~~
### ${icons[`lvl1`]} **Level 0** ${displayProgress(0)} (\`${user.xp}/${user.xp} XP\`)
**Using Skin:** :question_mark: \`None\` (0 ${icons.coin})

:no_entry_sign: This user has deleted their account.
                        `)
                                    .addFields(
                                        { name: `${icons.xp} **Total XP**`, value: `\`${user.xp} XP\``, inline: true },
                                        { name: `${icons.coin} **Coins**`, value: `\`?\``, inline: true },
                                        { name: `${icons.gem} **Gems**`, value: `\`?\``, inline: true },
                                        { name: ':trophy: **Wins**', value: `\`${user.wins}\``, inline: true },
                                        { name: ':video_game: **Games Played**', value: `\`?\``, inline: true },
                                        { name: ':star: **Winrate**', value: `\`?%\``, inline: true },
                                        { name: `${textures.CROWN1} **Crowns Destroyed**`, value: `\`?\``, inline: true },
                                        { name: `:bust_in_silhouette: **Skins Owned**`, value: `\`?\``, inline: true },
                                        { name: `:moneybag: **Inventory Value**`, value: `\`?\``, inline: true },
                                        { name: ':skull: **Kills**', value: `\`${user.kills}\``, inline: true },
                                        { name: ':skull_crossbones: **Deaths**', value: `\`?\``, inline: true },
                                        { name: ':crossed_swords: **KDR**', value: `\`?\``, inline: true }
                                    )
                                    .setFooter({ text: `?profile | @${user.name} (Player #${user.playerID})`})
                                    .setColor('Red')
                            ]
                        })
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[names[ign].id].accountType == -2) {
                    try {
                        const user = db[names[ign].id];
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setDescription(`
## :bust_in_silhouette: Profile of ~~${names[user.name].display}~~
### ${icons[`lvl1`]} **Level 0** ${displayProgress(0)} (\`${user.xp}/${user.xp} XP\`)
**Using Skin:** :question_mark: \`None\` (0 ${icons.coin})

:no_entry_sign: This user has been banned for \`${user.disableReason}\`
                        `)
                                    .addFields(
                                        { name: `${icons.xp} **Total XP**`, value: `\`${user.xp} XP\``, inline: true },
                                        { name: `${icons.coin} **Coins**`, value: `\`?\``, inline: true },
                                        { name: `${icons.gem} **Gems**`, value: `\`?\``, inline: true },
                                        { name: ':trophy: **Wins**', value: `\`${user.wins}\``, inline: true },
                                        { name: ':video_game: **Games Played**', value: `\`?\``, inline: true },
                                        { name: ':star: **Winrate**', value: `\`?%\``, inline: true },
                                        { name: `${textures.CROWN1} **Crowns Destroyed**`, value: `\`?\``, inline: true },
                                        { name: `:bust_in_silhouette: **Skins Owned**`, value: `\`?\``, inline: true },
                                        { name: `:moneybag: **Inventory Value**`, value: `\`?\``, inline: true },
                                        { name: ':skull: **Kills**', value: `\`${user.kills}\``, inline: true },
                                        { name: ':skull_crossbones: **Deaths**', value: `\`?\``, inline: true },
                                        { name: ':crossed_swords: **KDR**', value: `\`?\``, inline: true }
                                    )
                                    .setFooter({ text: `?profile | @${user.name} (Player #${user.playerID})` })
                                    .setColor('Red')
                            ]
                        })
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else {
                    try {
                        const user = db[names[ign].id];
                        user.profileviews++;
                        if (user.inventory[user.skin] < 1) user.skin = 'default';
                        const level = getLevel(user.xp);
                        let invWorth = 0;
                        Object.keys(user.inventory).forEach(i => {
                            invWorth += user.inventory[i] * skinPrices[i];
                        });
                        let kdr = (user.kills / user.deaths).toFixed(2);
                        let winrate = ((user.wins / user.plays) * 100).toFixed(2);
                        let badgeDescriptions = `${displayBadgeText('mod', user.badges.mod)}${displayBadgeText('verified', user.badges.verified)}${displayBadgeText('challenger', user.badges.challenger)}${displayBadgeText('crafter', user.badges.crafter)}`;
                        if (badgeDescriptions == '') badgeDescriptions = 'This user has no badges.';
                        if (isNaN(kdr)) kdr = 0;
                        if (isNaN(winrate)) winrate = 0;
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setDescription(`
## ${skins[user.skin]} Profile of ${names[user.name].display}${displayBadge('mod', user.badges.mod)}${displayBadge('verified', user.badges.verified)}${displayBadge('challenger', user.badges.challenger)}${displayBadge('crafter', user.badges.crafter)}
### ${icons[`lvl${user.levelIcon}`]} **Level ${level.level}** ${displayProgress(Math.floor((level.progress / level.required) * 100))} (\`${level.progress}/${level.required} XP\`)
**Using Skin:** ${skins[user.skin]} \`${skinNames[user.skin]}\` (${skinPrices[user.skin]} ${icons.coin})
**Account Created:** :calendar: <t:${Math.floor(user.created/1000)}:R> 
## **Badges:**
${badgeDescriptions}
                        `)
                                    .addFields(
                                        { name: `${icons.xp} **Total XP**`, value: `\`${user.xp} XP\``, inline: true },
                                        { name: `${icons.coin} **Coins**`, value: `\`${user.coins}\``, inline: true },
                                        { name: `${icons.gem} **Gems**`, value: `\`${user.gems}\``, inline: true },
                                        { name: ':trophy: **Wins**', value: `\`${user.wins}\``, inline: true },
                                        { name: ':video_game: **Games Played**', value: `\`${user.games}\``, inline: true },
                                        { name: ':star: **Winrate**', value: `\`${winrate}%\``, inline: true },
                                        { name: `${textures.CROWN1} **Crowns Destroyed**`, value: `\`${user.crownDestroys}\``, inline: true },
                                        { name: `:bust_in_silhouette: **Skins Owned**`, value: `\`0\``, inline: true },
                                        { name: `:moneybag: **Inventory Value**`, value: `\`${invWorth}\``, inline: true },
                                        { name: ':skull: **Kills**', value: `\`${user.kills}\``, inline: true },
                                        { name: ':skull_crossbones: **Deaths**', value: `\`${user.deaths}\``, inline: true },
                                        { name: ':crossed_swords: **KDR**', value: `\`${kdr}\``, inline: true }
                                    )
                                    .setFooter({ text: `?profile | @${user.name} (Player #${user.playerID})${user.settings.profileviews ? ' | ' + user.profileviews + ' profile views' : ''}` })
                                    .setColor(embedColors[user.settings.embedcolor])
                            ]
                        })
                    } catch (error) {
                        return console.error(`Failed to send ?profile message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                }
            }
        }
        if (message.content.startsWith('?lootboxes')) {
            if (db[message.author.id] == undefined) {
                try {
                    return message.reply({ embeds: [noAccountEmbed] });
                } catch (error) {
                    return console.error(`Failed to send ?lootboxes message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            } else if (db[message.author.id].accountType == -1) {
                try {
                    return message.reply({ embeds: [deletedEmbed] });
                } catch (error) {
                    return console.error(`Failed to send ?lootboxes message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            } else if (db[message.author.id].accountTpe == -2) {
                try {
                    return message.reply({ embeds: [bannedEmbed] });
                } catch (error) {
                    return console.error(`Failed to send ?lootboxes message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            } else {
                try {
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`${icons.goodbox} Lootbox Inventory`)
                                .setDescription(`
${icons.commonbox} **Common Lootbox** - \`${db[message.author.id].lootboxes.common}x\`
${icons.goodbox} **Good Lootbox** - \`${db[message.author.id].lootboxes.good}x\`
${icons.epicbox} **Epic Lootbox** - \`${db[message.author.id].lootboxes.epic}x\`
${icons.legendarybox} **Legendary Lootbox** - \`${db[message.author.id].lootboxes.legendary}x\`
${icons.mythicbox} **Mythic Lootbox** - \`${db[message.author.id].lootboxes.mythic}x\`
`)
                                .setColor('Blue')
                                .setFooter({text: 'Lootbox Inventory | ?lootboxes'})
                        ]
                    })
                } catch (error) {
                    return console.error(`Failed to send ?lootboxes message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            }
        }
        if (message.content.startsWith('?shop')) {
            try {
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:shopping_cart: Shopping Cart`)
                            .setDescription(`
* Use \`?unbox\` and \`?buy\` to either open lootboxes or buy them in the store accordingly with their IDs as the parameters
* Their IDs are specified right next to the item 

${icons.commonbox} **Common Lootbox** - 1,000 ${icons.coin} (\`commonbox\` / \`common\`)
> :green_square: Common - \`70%\`
> :blue_square: Good - \`20%\`
> :purple_square: Epic - \`10%\`
${icons.goodbox} **Good Lootbox** - 2,000 ${icons.coin} (\`goodbox\` / \`good\`)
> :green_square: Common - \`30%\`
> :blue_square: Good - \`50%\`
> :purple_square: Epic - \`15%\`
> :yellow_square: Legendary - \`5%\`
${icons.epicbox} **Epic Lootbox** - 4,000 ${icons.coin} (\`epicbox\` / \`epic\`)
> :green_square: Common - \`10%\`
> :blue_square: Good - \`15%\`
> :purple_square: Epic - \`65%\`
> :yellow_square: Legendary - \`10%\`
${icons.legendarybox} **Legendary Lootbox** - 7,000 ${icons.coin} (\`legendarybox\` / \`legendary\`)
> :green_square: Common - \`5%\`
> :blue_square: Good - \`5%\`
> :purple_square: Epic - \`10%\`
> :yellow_square: Legendary - \`73%\`
> :red_square: Mythic - \`7%\`
${icons.mythicbox} **Mythic Lootbox** - *Unobtainable through coins, but obtainable through \`?usercraft\` and \`?challenges\`*
> :blue_square: Good - \`5%\`
> :purple_square: Epic - \`5%\`
> :yellow_square: Legendary - \`10%\`
> :red_square: Mythic - \`80%\`
`)
                            .setColor('Yellow')
                            .setFooter({ text: 'Lootbox Shop | ?shop' })
                    ]
                })
            } catch (error) {
                return console.error(`Failed to send ?shop message at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?buy')) {
            const box = message.content.split('?buy ')[1];
            if (!box || !['common', 'good', 'epic', 'legendary', 'commonbox', 'goodbox', 'epicbox', 'legendarybox'].includes(box)) {
                try {
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: Invalid box specified!')
                                .setDescription(`In order to purchase a ${icons.goodbox} **Lootbox** using the \`?buy\` command, you need to specify a valid box ID that you want to buy, like so: \`?buy <lootbox>\`, you can check all the box IDs in the \`?shop\` menu`)
                                .setColor('Red')
                                .setFooter({text: 'Specify a box | ?buy'})
                        ]
                    });
                } catch (error) {
                    return console.error(`Failed to send ?buy message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            } else {
                if (db[message.author.id] == undefined) {
                    try {
                        return message.reply({ embeds: [noAccountEmbed] });
                    } catch (error) {
                        return console.error(`Failed to send ?buy message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[message.author.id].accountType == -1) {
                    try {
                        return message.reply({ embeds: [deletedEmbed] });
                    } catch (error) {
                        return console.error(`Failed to send ?buy message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[message.author.id].accountType == -2) {
                    try {
                        return message.reply({ embeds: [bannedEmbed] });
                    } catch (error) {
                        return console.error(`Failed to send ?buy message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else {
                    try {
                        const user = db[message.author.id];
                        if (user.coins < lootboxPrices[box]) return message.reply({
                            embeds: [ // meligoob -w-
                                new EmbedBuilder()
                                    .setTitle(':no_entry_sign: Not enough coins!')
                                    .setDescription(`You do not have enough coins to purchase ${lootboxEmojis[box]} **${lootboxNames[box]}**! You have \`${user.coins}\` ${icons.coin}, and you need \`${lootboxPrices[box]}\` to purchase this lootbox!`)
                                    .setColor('Red')
                                    .setFooter({ text: 'Not enough coins | ?buy' })
                            ]
                        });
                        db[message.author.id].coins -= lootboxPrices[box];
                        db[message.author.id].lootboxes[box.replace('box', '')] += 1;
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(`${lootboxEmojis[box]} Bought ${lootboxNames[box]}!`)
.setDescription(`You have purchased a ${lootboxEmojis[box]} **${lootboxNames[box]}** for ${lootboxPrices[box]} ${icons.coin}! You now have ${db[message.author.id].coins} ${icons.coin} left`)
                                    .setColor('Green')
                                    .setFooter({text: 'Bought a lootbox | ?buy'})
                            ]
                        })
                    } catch (error) {
                        return console.error(`Failed to process ?buy at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                }
            } 
        }
        if (message.content.startsWith('?unbox')) {
            const box = message.content.split('?unbox ')[1];
            if (!box || !['common', 'good', 'epic', 'legendary', 'mythic', 'commonbox', 'goodbox', 'epicbox', 'legendarybox', 'mythicbox'].includes(box)) {
                try {
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: Invalid box specified!')
                                .setDescription(`In order to open a lootbox using \`?unbox\` command, you need to specify a valid box ID that you want to open, like so: \`?unbox <lootbox>\`, you can check all the box IDs in the \`?shop\` menu`)
                                .setColor('Red')
                                .setFooter({ text: 'Specify a box | ?unbox' })
                        ]
                    });
                } catch (error) {
                    return console.error(`Failed to send ?unbox message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            } else {
                if (db[message.author.id] == undefined) {
                    try {
                        return message.reply({ embeds: [noAccountEmbed] });
                    } catch (error) {
                        return console.error(`Failed to send ?unbox message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[message.author.id].accountType == -1) {
                    try {
                        return message.reply({ embeds: [deletedEmbed] });
                    } catch (error) {
                        return console.error(`Failed to send ?unbox message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[message.author.id].accountType == -2) {
                    try {
                        return message.reply({ embeds: [bannedEmbed] });
                    } catch (error) {
                        return console.error(`Failed to send ?unbox message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else if (db[message.author.id].lootboxes[box.replace('box', '')] < 1) {
                    try {
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(':no_entry_sign: You do not own this lootbox!')
                                    .setDescription(`You cannot open a ${lootboxEmojis[box]} **${lootboxNames[box]}** because you do not own one!`)
                                    .setColor('Red')
                                    .setFooter({text: 'You do not own this lootbox | ?unbox'})
                            ]
                        });
                    } catch (error) {
                        return console.error(`Failed to send ?unbox message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                } else {
                    const reward = roll(box.replace('box', ''));
                    db[message.author.id].lootboxes[box.replace('box', '')]--;
                    db[message.author.id].inventory[reward.skin]++;
                    try {
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(`${lootboxEmojis[box]} ${lootboxNames[box]} opened!`)
                                    .setDescription(`
You have opened a ${lootboxEmojis[box]} **${lootboxNames[box]}** and received:
✨✨✨✨✨
# ${rarityIcons[reward.rarity]} | ${skins[reward.skin]} ${skinNames[reward.skin]}
✨✨✨✨✨

*This skin is worth **${skinPrices[reward.skin]}** ${icons.coin}*
`)
                                    .setColor('Yellow')
                                    .setFooter({text: `${db[message.author.id].name} has unboxed a ${skinNames[reward.skin]} | ?unbox`})
                            ]
                        });
                    } catch (error) {
                        return console.error(`Failed to send ?unbox message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                }
            }
        }
        if (message.content.startsWith('?inventory')) {
            let user = message.author.id;
            let ign = message.content.split('?inventory ')[1]
            if (!ign) user = message.author.id;
            if (ign) ign = ign.toLowerCase();
            if (db[user] == undefined) {
                try {
                    return message.reply({
                        embeds: [noAccountEmbed]
                    });
                } catch (error) {
                    return console.error(`Failed to send ?inventory message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            };
            if (ign && names[ign.toLowerCase()] !== undefined) user = names[ign.toLowerCase()].id;
            if (ign && names[ign.toLowerCase()] == undefined) {
                try {
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This user doesn't exit!`)
                                .setDescription(`Please specify a valid in-game name, if you are trying to use mentions or a person's name, you must use their username that they registered in the bot with the \`?register\` command!`)
                                .setColor('Red')
                                .setFooter({text: 'Invalid user | ?inventory'})
                        ]
                    });
                } catch (error) {
                    return console.error(`Failed to send ?inventory message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            }
            try {
                let inv = '';
                Object.keys(db[user].inventory).reverse().forEach(skin => {
                    inv += inventoryDisplay(skin, db[user].inventory[skin]);
                });
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:bust_in_silhouette: Inventory of ${db[user].name}`)
                            .setDescription(`
${inv}
`)
                            .setColor(embedColors[db[user].settings.embedcolor])
                            .setFooter({text: `Inventory of @${db[user].name} | ?inventory`})
                    ]
                })
            } catch (error) {
                return console.error(`Failed to send ?inventory message at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?equip')) {
            const skin = message.content.split('?equip ')[1];
            if (!skin) {
                try {
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: No skin specified!')
                                .setDescription(`In order to equip a skin, you need to specify one! Do it like this: \`?equip <skinID>\`. To check your skins, use \`?inventory\`, please keep in reminder that the skin IDs are basically always lowercase and no-space versions of the skin labels you see, for example ${skins['rgbchicken']} **RGB Chicken** is \`rgbchicken\`!`)
                                .setColor('Red')
                                .setFooter({ text: 'No skin specified | ?equip' })
                        ]
                    });
                } catch (error) {
                    return console.error(`Failed to send ?equip message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            } else {
                if (db[message.author.id] == undefined) {
                    try {
                        return message.reply({ embeds: [noAccountEmbed] });
                    } catch (error) {
                        return console.error(`Failed to send ?equip message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                }
                if (!skins[skin]) {
                    try {
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(':no_entry_sign: Invalid skin specified!')
                                    .setDescription(`The skin you specified in your parameter does not exist! Please keep in mind skin IDs are more than always lowercase and no-space versions of their labels, i.e. ${skins['rgbchicken']} **RGB Chicken** is \`rgbchicken\``)
                                    .setColor('Red')
                                    .setFooter({ text: 'Invalid skin specified | ?equip' })
                            ]
                        });
                    } catch (error) {
                        return console.error(`Failed to send ?equip message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                }
                if (db[message.author.id].inventory[skin] < 1) {
                    try {
                        return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(':no_entry_sign: You do not own this skin!')
                                    .setDescription(`In your inventory, you do not own a single ${skins[skin]} **${skinNames[skin]}**! Therefore you cannot equip it! To check your skins that you own, use \`?inventory\``)
                                    .setColor('Red')
                                    .setFooter({ text: 'Insufficient funds | ?equip' })
                            ]
                        })
                    } catch (error) {
                        return console.error(`Failed to send ?equip message at ${message.channel.id}: ${error}`);
                        queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                    }
                }
                db[message.author.id].skin = skin;
                try {
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:white_check_mark: Equipped ${skins[skin]} ${skinNames[skin]}!`)
                                .setColor('Green')
                        ]
                    });
                } catch (error) {
                    return console.error(`Failed to send ?equip message at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }

            }
        }
            if (message.content.startsWith('?sell')) {
                try {
                    const skin = message.content.split('?sell ')[1];
                    if (!skin) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: No skin specified!')
                                .setDescription(`In order to sell a skin, you need to specify it, like this: \`?sell <skinID>\`, please keep in mind that skin IDs are always lowercase and no-space versions of their labels, i.e. ${skins.rgbchicken} **RGB Chicken** is \`rgbchícken\``)
                                .setColor('Red')
                                .setFooter({ text: 'No skin specified | ?sell' })
                        ]
                    });
                    if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                    if (db[message.author.id].accountType == -1) return message.reply({ embeds: [deletedEmbed] });
                    if (db[message.author.id].accountType == -2) return message.reply({ embeds: [bannedEmbed] });
                    if (!skins[skin]) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: Invalid skin specified!')
                                .setDescription(`The skin you entered doesn't exist, please check that you are entering a valid skin ID. Skin IDs are lowercase and no-space versions of their original names, like ${skins.rgbchicken} **RGB Chicken** is \`rgbchicken\``)
                                .setColor('Red')
                                .setFooter({ text: 'Invalid skin specified | ?sell' })
                        ]
                    });
                    if (db[message.author.id].inventory[skin] < 1) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: You do not own this skin!')
                                .setDescription(`You can't sell ${skins[skin]} **${skinNames[skin]}** because you do not own it! Please make sure to check your \`?inventory\` for skins you own!`)
                                .setColor('Red')
                                .setFooter({ text: 'Insufficient funds | ?sell' })
                        ]
                    });
                    if (rarityOfSkin[skin] == 'default') return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: You cannot sell this skin!')
                                .setDescription(`Because this skin is the :question_mark: **Default** rarity, it's given to you at the creation of your account, these skins are meant to fill an empty inventory so you have skins to use, not to be sold, therefore you cannot sell this!`)
                                .setColor('Red')
                                .setFooter({ text: 'Why sell default skin ;< | ?sell' })
                        ]
                    });
                    db[message.author.id].inventory[skin]--;
                    db[message.author.id].coins += skinPrices[skin];
                    if (skin == 'rich' || skin == 'killermouse') db[message.author.id].gems += 3;
                    if (skin == 'spaceinvader') db[message.author.id].gems += 4;
                    if (skin == 'femoby' || skin == 'catfemoby') db[message.author.id].gems += 10;
                    if (skin == 'rgbchicken') db[message.author.id].gems += 30;
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':white_check_mark: Skin sold!')
                                .setDescription(`Sold ${skins[skin]} **${skinNames[skin]}** for ${skinPrices[skin]} ${icons.coin}${gemSellDisplay(skin)}! You now have **${db[message.author.id].coins}** ${icons.coin}`)
                                .setColor('Green')
                                .setFooter({ text: `@${db[message.author.id].name} sold ${skinNames[skin]} | ?sell` })
                        ]
                    });
                } catch (error) {
                    console.error(`Failed to process ?sell command at ${message.channel.id}: ${error}`);
                    queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
                }
            }
        if (message.content.startsWith('?usercraft')) {
            try {
                const user = db[message.author.id];
                const item = message.content.split('?usercraft ')[1];
                if (!item) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':tools: User Crafting Recipes')
                            .setDescription(`
* With this command, you can craft skins! Unlike \`?craft\` which is used in-game for preparation, here you can craft your own skins and different **LONG-TERM** items (i.e. lootboxes, badges, boosters, etc.)!
* Main currency used here are ${icons.gem} **Gems**! You can get these by either selling :red_square: **Mythic** skins, or in-game with a chance everytime you destroy a heavier block like ${textures.STEEL} **Reinforced Steel** or :purple_square: **Obsidian**
* When crafting an item, use it's ID as the parameter, like this: \`?usercraft <itemID>\`

# Recipes
${icons.mythicbox} **Mythic Lootbox** - 50 ${icons.gem} (\`mythicbox\`)
${icons.crafter} **Crafter (User Badge)** - 50 ${icons.gem} (\`crafter\`)
`)
                            .setColor('Yellow')
                            .setFooter({text: 'User Crafting Recipes | ?usercraft'})
                    ]
                });
                if (user == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (user.accountType == -1) return message.reply({ embeds: [deletedEmbed] });
                if (user.accountType == -2) return message.reply({ embeds: [bannedEmbed] });
                if (item == 'mythicbox' && user.gems < 50) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: You do not have enough for this item!')
                            .setDescription(`A ${icons.mythicbox} **Mythic Lootbox** requires **50** ${icons.gem}! You have only ${user.gems} ${icons.gem}! You cannot craft this item!`)
                            .setColor('Red')
                            .setFooter({text: `Ya that box is expensive isn't it ;< | ?usercraft`})
                    ]
                });
                if (item == 'crafter' && user.gems < 50) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: You do not have enough for this item!')
                            .setDescription(`A ${icons.crafter} **Crafter (User Badge)** requires **50** ${icons.gem}! You have only ${user.gems} ${icons.gem}! You cannot craft this item!`)
                            .setColor('Red')
                            .setFooter({ text: `Such expensive badge woaa ;< | ?usercraft` })
                    ]
                });
                if (item == 'crafter' && user.badges.crafter == 1) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: You already own this badge!')
                            .setDescription(`You already own the ${icons.crafter} **Crafter** profile badge! You cannot craft it again or get rid of it!`)
                            .setColor('Red')
                            .setFooter({ text: `U ALREADY OWN ITTT WHY CRAFT AGAIN ;< | ?usercraft` })
                    ]
                });

                if (item == 'mythicbox') {
                    user.gems -= 50;
                    user.lootboxes.mythic++;
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:white_check_mark: Crafted ${icons.mythicbox} Mythic Lootbox successfully!`)
                                .setDescription(`You have crafted a ${icons.mythicbox} **Mythic Lootbox** for 50 ${icons.gem}! You now have ${user.gems} ${icons.gem} left!`)
                                .setColor('Green')
                                .setFooter({ text: `Yayyy mythic box -w- | ?usercraft` })
                        ]
                    });
                };
                if (item == 'crafter') {
                    user.gems -= 50;
                    user.badges.crafter = 1;
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:white_check_mark: Crafted ${icons.crafter} Crafter Profile Badge successfully!`)
                                .setDescription(`You have crafted the ${icons.crafter} **Crafter (Profile Badge)** for 50 ${icons.gem}! You now have ${user.gems} ${icons.gem} left and your profile now has the new badge already equipped (and shown in-game)! Enjoy your new badge! :tada:`)
                                .setColor('Green')
                                .setFooter({text: `WOAA NEW KEWLIE BADGE :o | ?usercraft`})
                        ]
                    });
                };

                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This item doesn\'t exist!')
                            .setDescription(`The item you specified doesn't exist, use this command without any parameters to check the list of items and their IDs that you have to specify when trying to craft them! Use the command like this: \`?usercraft <itemID>\``)
                            .setColor('Red')
                            .setFooter({ text: `Item doesn't exist | ?usercraft` })
                    ]
                });
                
            } catch (error) {
                console.error(`Failed to process ?usercraft command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?challenges')) {
            try {
                const user = db[message.author.id];
                let tier = user.challengeTier;
                let completingTier = user.challengeTier + 1;
                if (completingTier > 4) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`${icons.challenger4} You have completed all Challenges!`)
                            .setDescription(`You have completed all ${icons.challenger1} **Tier 1**, ${icons.challenger2} **Tier 2**, ${icons.challenger3} **Tier 3** and ${icons.challenger4} **Tier 4** challenges and already own the maximum best possible obtained from them! Congratulations! :tada:`)
                            .setColor(challengeEmbedColors.tier4)
                            .setFooter({text: `yea u already did everything man -w- | ?challenges`})
                    ]
                });
                if (user == undefined) return message.reply({ embeds: [noAccountEmbed] });
                let challenges = '';
                Object.keys(user.currentChallengeRequirements).forEach(challenge => {
                    challenges += challengeWholeDisplay(`${challenge}${user.currentChallengeRequirements[challenge]}`, user.currentChallengeProgress[challenge], user.currentChallengeRequirements[challenge]);
                });
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`${icons['challenger' + completingTier]} Tier ${completingTier} Challenges`)
                            .setDescription(`
**You have completed \`${challengeCountForTierProgress(message.author.id)}/${challengeCountForTierRequired(message.author.id)}\` ${icons['challenger' + completingTier]} Challenges:**
${challenges}
**Complete all Challenges in this tier to get:**
> **${icons['challenger' + completingTier]} Tier ${completingTier} Challenger Badge**
${challengeTierRewardDisplay('coins', challengeRewards['tier' + completingTier].coins)}${challengeTierRewardDisplay('xp', challengeRewards['tier' + completingTier].xp)}${challengeTierRewardDisplay('common', challengeRewards['tier' + completingTier].lootboxes.common)}${challengeTierRewardDisplay('good', challengeRewards['tier' + completingTier].lootboxes.good)}${challengeTierRewardDisplay('epic', challengeRewards['tier' + completingTier].lootboxes.epic)}${challengeTierRewardDisplay('legendary', challengeRewards['tier' + completingTier].lootboxes.legendary)}${challengeTierRewardDisplay('mythic', challengeRewards['tier' + completingTier].lootboxes.mythic)}
`)
                            .setColor(challengeEmbedColors[`tier${completingTier}`])
                            .setFooter({text: `@${user.name}'s Tier ${completingTier} Challenges | ?challenges`})
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?challenges command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?settings')) {
            try {
                const user = db[message.author.id];
                const setting = message.content.split('?settings ')[1];
                if (user == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (user.accountType == -1) return message.reply({ embeds: [deletedEmbed] });
                if (user.accountType == -2) return message.reply({ embeds: [bannedEmbed] });
                let anonModeUnlocked = user.accountType > 1;
                const level = getLevel(user.xp).level;
                const currentColor = user.settings.embedcolor;
                const currentColorHex = embedColors[currentColor];
                const profileViewsStatus = user.settings.profileviews;
                const anonModeStatus = user.settings.anonymous;
                if (!setting) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:gear: ${names[user.name].display}'s settings`)
                            .setDescription(`
* Change a setting using \`?settings <ID>\`, the ID is specified in the \`code block\` right after the category name
> ${icons['lvl' + user.levelIcon]} **Level Icon** - Change the icon that displays your level in-game and on your profile! (\`levelicon\`)
> :art: **Embed Color** - Change the sidebar color of the embed color of your profile and inventory (\`embedcolor\`)
> :eye: **Profile Views** - Change if you want your profile to log how many it has been viewed by other people (\`profileviews\`)
> ${settingsAnonModeDisplay(anonModeUnlocked)} (\`anonmode\`)
`)
                            .setColor(currentColorHex)
                            .setFooter({ text: `Settings of @${user.name} | ?settings` })
                    ]
                });
                if (setting == 'levelicon') return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:gear: ${names[user.name].display}'s ${icons['lvl' + user.levelIcon]} Level Icon Settings`)
                            .setDescription(`                
* Level icons shown with a :lock: are locked and your level is too low to use them
* Their buttons are automatically disabled so you cannot set your level to them
* Use the buttons below to change your level icon
* :white_check_mark: **You are currently using: ${icons['lvl' + user.levelIcon]} Level ${user.levelIcon} icon**
* ${icons.xp} **You are currently Level \`${level}\`**
${settingsLevelIconUnlockDisplay(1, level)} **Level 1**
${settingsLevelIconUnlockDisplay(5, level)} **Level 5**
${settingsLevelIconUnlockDisplay(10, level)} **Level 10**
${settingsLevelIconUnlockDisplay(15, level)} **Level 15**
${settingsLevelIconUnlockDisplay(20, level)} **Level 20**
${settingsLevelIconUnlockDisplay(30, level)} **Level 30**
${settingsLevelIconUnlockDisplay(40, level)} **Level 40**
${settingsLevelIconUnlockDisplay(50, level)} **Level 50**
${settingsLevelIconUnlockDisplay(60, level)} **Level 60**
${settingsLevelIconUnlockDisplay(70, level)} **Level 70**
${settingsLevelIconUnlockDisplay(80, level)} **Level 80**
${settingsLevelIconUnlockDisplay(90, level)} **Level 90**
${settingsLevelIconUnlockDisplay(100, level)} **Level 100**
`) 
                            .setColor(currentColorHex)
                            .setFooter({text: `@${user.name}'s Level Icon settings | ?settings`})
                    ],
                    components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl1)
                                    .setCustomId('settings_levelicon_lvl1_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(1, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(1, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl5)
                                    .setCustomId('settings_levelicon_lvl5_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(5, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(5, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl10)
                                    .setCustomId('settings_levelicon_lvl10_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(10, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(10, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl15)
                                    .setCustomId('settings_levelicon_lvl15_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(15, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(15, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl20)
                                    .setCustomId('settings_levelicon_lvl20_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(20, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(20, level))
                        ),
                        new ActionRowBuilder()
                                    .addComponents(
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl30)
                                    .setCustomId('settings_levelicon_lvl30_' + message.author.id)
                                     .setDisabled(settingsLevelIconUnlockBool(30, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(30, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl40)
                                    .setCustomId('settings_levelicon_lvl40_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(40, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(40, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl50)
                                    .setCustomId('settings_levelicon_lvl50_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(50, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(50, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl60)
                                    .setCustomId('settings_levelicon_lvl60_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(60, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(60, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl70)
                                    .setCustomId('settings_levelicon_lvl70_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(70, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(70, level))
                        ),
                        new ActionRowBuilder()
                                    .addComponents(
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl80)
                                    .setCustomId('settings_levelicon_lvl80_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(80, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(80, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl90)
                                    .setCustomId('settings_levelicon_lvl90_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(90, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(90, level)),
                                new ButtonBuilder()
                                    .setEmoji(icons.lvl100)
                                    .setCustomId('settings_levelicon_lvl100_' + message.author.id)
                                    .setDisabled(settingsLevelIconUnlockBool(100, level))
                                    .setStyle(settingsLevelIconUnlockButtonStyle(100, level))
                        )
                    ]
                });
                if (setting == 'embedcolor') return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:gear: ${names[user.name].display}'s :art: Embed Color Settings`)
                            .setDescription(`
* Change the sidebar color of your embeds for the \`?profile\`, \`?inventory\` and \`?settings\` commands for you
* You can use the current **10** colors using the buttons below:
* You are currently using the **${displayEmbedColor(embedColors[user.settings.embedcolor])}** color
`)
                            .setColor(currentColorHex)
                            .setFooter({text: `@${user.name}'s Embed Color Settings | ?settings`})
                    ],
                    components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setEmoji('🟥')
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'red'))
                                    .setCustomId('settings_embedcolor_red_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'red')),
                                new ButtonBuilder()
                                    .setEmoji('🟧')
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'orange'))
                                    .setCustomId('settings_embedcolor_orange_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'orange')),
                                new ButtonBuilder()
                                    .setEmoji('🟨')
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'yellow'))
                                    .setCustomId('settings_embedcolor_yellow_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'yellow')),
                                new ButtonBuilder()
                                    .setEmoji('🟩')
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'green'))
                                    .setCustomId('settings_embedcolor_green_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'green')),
                                new ButtonBuilder()
                                    .setEmoji(icons.mintycolor)
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'minty'))
                                    .setCustomId('settings_embedcolor_minty_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'minty')),
                        ),
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setEmoji('🟦')
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'blue'))
                                    .setCustomId('settings_embedcolor_blue_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'blue')),
                                new ButtonBuilder()
                                    .setEmoji(icons.darkbluecolor)
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'darkblue'))
                                    .setCustomId('settings_embedcolor_darkblue_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'darkblue')),
                                new ButtonBuilder()
                                    .setEmoji('⬛')
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'black'))
                                    .setCustomId('settings_embedcolor_black_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'black')),
                                new ButtonBuilder()
                                    .setEmoji('⬜')
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'white'))
                                    .setCustomId('settings_embedcolor_white_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'white')),
                                new ButtonBuilder()
                                    .setEmoji(icons.pinkcolor)
                                    .setDisabled(currentEmbedColorButtonDisableBool(currentColor, 'pink'))
                                    .setCustomId('settings_embedcolor_pink_' + message.author.id)
                                    .setStyle(currentEmbedColorButtonStyle(currentColor, 'pink')),

                        )
                    ]
                });
                if (setting == 'profileviews') return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:gear: ${names[user.name].display}'s :eye: Profile Views Settings`)
                            .setDescription(`
* Toggle whenever you want your \`?profile\` to log how many times has it been viewed by a different person in the embed footer (bottom text)
* This setting is currently: **${profileViewsStatus == true ? '✅' : '✖️'} ${profileViewsStatus == true ? 'Enabled' : 'Disabled'}**
                            `)
                            .setColor(currentColorHex)
                            .setFooter({text: `@${user.name}'s Profile Views settings | ?settings`})
                    ],
                    components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setEmoji(profileViewsStatus == false ? '✅' : '✖️')
                                    .setCustomId('settings_profileviews_toggle_' + message.author.id)
                                    .setLabel(profileViewsStatus == false ? 'Enable' : 'Disable')
                                    .setStyle(profileViewsStatus == false ? 'Success' : 'Danger')
                        )
                    ]
                });
                if (setting == 'anonmode') return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:gear: ${names[user.name].display}'s :detective: Anonymous Mode Settings`)
                            .setDescription(`
* Toggle whenever you want your identity to be shown in-game (even with Hide Identities disabled) shown or hidden
* This changes your appearence only in the lobby and in the in-game fight HUD, but people can still view your original \`?profile\` if they know your IGN 
* This settings hides all your other badges and instead gives you the ${icons.anonmode} **Anonymous Mode** badge (not shown on profile)
> \`Regular: (Without Anonymous Mode)\` ${icons['lvl' + user.levelIcon]} | ${skins[user.skin]} | **${names[user.name].display}**${displayBadge('mod', user.badges.mod)}${displayBadge('verified', user.badges.verified)}${displayBadge('challenger', user.badges.challenger)}${displayBadge('crafter', user.badges.crafter)}
> \`Anonymous Mode Enabled:\` ${icons['lvl' + user.levelIcon]} | ${skins[user.skin]} | **[Anonymous Player]**${icons.anonmode}

**This setting requires the ${icons.verified} \`Verified\` profile badge**
`)
                            .setColor(currentColorHex)
                            .setFooter({text: `@${user.name}'s Anonymous Mode Settings | ?settings`})
                    ],
                    components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setEmoji(anonModeStatus == false ? '✅' : '✖️')
                                    .setCustomId('settings_anonmode_toggle_' + message.author.id)
                                    .setLabel(anonModeStatus == false ? 'Enable' : 'Disable')
                                    .setStyle(anonModeStatus == false ? 'Success' : 'Danger')
                                    .setDisabled(anonModeUnlocked == false)
                        )
                    ]
                });
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: Invalid setting specified!')
                            .setDescription(`The setting you specified is not a valid category! Please use the \`?settings\` command without any parameters to see the category list!`)
                            .setColor('Red')
                            .setFooter({text: 'Invalid setting ;< | ?settings'})
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?settings command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        // Mod Commands
        if (message.content.startsWith('?verify')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({embeds: [noAccountEmbed]});
                if (db[message.author.id].accountType < 3) return message.reply({embeds: [modEmbed]});
                const ign = message.content.split('?verify ')[1];
                if (!ign || db[names[ign].id] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.badges.verified > 0) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(icons.verified + ' This user is already verified!')
                            .setColor('Red')
                    ]
                });
                user.badges.verified = 1;
                if (user.accountType < 2) user.accountType = 2;
                return message.reply({content: `:white_check_mark: Set \`${ign}\`'s Account Type to **${user.accountType}** and granted ${icons.verified} **Verified** badge`});
            } catch (error) {
                console.error(`Failed to process ?verify command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?unverify')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 3) return message.reply({ embeds: [modEmbed] });
                const ign = message.content.split('?unverify ')[1];
                if (!ign || db[names[ign].id] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.badges.verified < 1) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user is not already verified!')
                            .setColor('Red')
                    ]
                });
                user.badges.verified = 0;
                if (user.accountType < 3) user.accountType = 1;
                return message.reply({ content: `:white_check_mark: Set \`${ign}\`'s Account Type to **${user.accountType}** and revoked ${icons.verified} **Verified** badge` });
            } catch (error) {
                console.error(`Failed to process ?unverify command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?mod')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 4) return message.reply({ embeds: [headModEmbed] });
                const ign = message.content.split('?mod ')[1];
                if (!ign || db[names[ign].id] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.badges.mod > 0) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(icons.verified + ' This user is already a mod!')
                            .setColor('Red')
                    ]
                });
                user.badges.mod = 1;
                if (user.accountType < 3) user.accountType = 3;
                return message.reply({ content: `:white_check_mark: Set \`${ign}\`'s Account Type to **${user.accountType}** and granted ${icons.mod} **Moderator** badge` });
            } catch (error) {
                console.error(`Failed to process ?mod command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?unmod')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 4) return message.reply({ embeds: [headModEmbed] });
                const ign = message.content.split('?unmod ')[1];
                if (!ign || db[names[ign].id] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.badges.mod < 1) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user is already not a mod!')
                            .setColor('Red')
                    ]
                });
                user.badges.mod = 0;
                if (user.badges.verified == 1) user.accountType = 2;
                if (user.badges.verified < 1) user.accountType = 1;
                return message.reply({ content: `:white_check_mark: Set \`${ign}\`'s Account Type to **${user.accountType}** and revoked ${icons.mod} **Moderator** badge` });
            } catch (error) {
                console.error(`Failed to process ?mod command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?ban')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 3) return message.reply({ embeds: [modEmbed] });
                const ign = message.content.split('?ban ')[1];
                if (!ign || names[ign] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.accountType == -2) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user is already banned!')
                            .setColor('Red')
                    ]
                });
                if (user.accountType > 2) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: You cannot ban this user because they are a ' + icons.mod + ' Moderator!')
                            .setColor('Red')
                    ]
                });
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:hammer: Ban \`@${ign}\`?`)
                            .setDescription(`
You are about to ban ${skins[user.skin]} **${user.display}** (Level ${getLevel(user.xp).level}), are you sure?
Press the button below to open up a modal to type out the reason and confirm giving the user a ban
`)
                            .setColor('Red')
                            .setFooter({text: `?ban | woahh banning are we`})
                    ],
                    components: [
                        new ActionRowBuilder()
                            .addComponents(
                            new ButtonBuilder()
                            .setCustomId('ban_' + message.author.id + '_' + names[ign].id)
                            .setLabel('Ban User')
                            .setStyle('Danger')
                            .setEmoji('🔨')
                        )
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?ban command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?unban')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 3) return message.reply({ embeds: [modEmbed] });
                const ign = message.content.split('?unban ')[1];
                if (!ign || names[ign] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.accountType !== -2) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user is already not banned!')
                            .setColor('Red')
                    ]
                });
                user.accountType = 1;
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:white_check_mark: Unbanned \`@${ign}\`!`)
                            .setColor('Green')
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?unban command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?reqban')) {
            try {
                const ign = message.content.split('?reqban ')[1];
                if (db[message.author.id] == undefined) return message.reply({embeds: [noAccountEmbed]});
                if (db[message.author.id].accountType < 3) return message.reply({ embeds: [modEmbed] });
                if (!ign || names[ign] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (!user.canUseRequest) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user is already request banned!')
                            .setColor('Red')
                    ]
                });
                user.canUseRequest = false;
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:white_check_mark: Request banned \`@${ign}\`!`)
                            .setColor('Green')
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?reqban command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?requnban')) {
            try {
                const ign = message.content.split('?requnban ')[1];
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 3) return message.reply({ embeds: [modEmbed] });
                if (!ign || names[ign] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.canUseRequest) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user is not already request banned!')
                            .setColor('Red')
                    ]
                });
                user.canUseRequest = true;
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:white_check_mark: Removed \`@${ign}\`'s request ban!`)
                            .setColor('Green')
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?reqban command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?send')) {
            try {
                const ign = message.content.split('?send ')[1];
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 3) return message.reply({ embeds: [modEmbed] });
                if (!ign || names[ign] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = names[ign].id
                if (db[user].inbox.length >= 5) {
                    db[user].inboxFails++;
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This user's inbox is full!`)
                                .setColor('Red')
                                .setFooter({text: `?send | +1 unsent message has been added to their counter, they now have ${db[user].inboxFails}`})
                        ]
                    });
                }
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':envelope: Send a Message')
                            .setDescription(`
You are about to send a message to ${skins[db[user].skin]} **${db[user].display}** (\`${db[user].name}\`)
Click the button below to open up a modal to write the message to send!
`)
                            .setColor('Green')
                            .setFooter({text: '?send | Click the Send button!'})
                    ], components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setLabel('Send')
                                    .setEmoji('✉️')
                                    .setStyle('Success')
                                    .setCustomId('send_' + user + '_' + message.author.id)
                            )
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?send command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?dismissinbox')) {
            try {
                const ign = message.content.split('?dismissinbox ')[1];
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 3) return message.reply({ embeds: [modEmbed] });
                if (!ign || names[ign] == undefined) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user doesn\'t exist!')
                            .setColor('Red')
                    ]
                });
                const user = db[names[ign].id];
                if (user.inbox.length < 1) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: This user\'s inbox is empty!')
                            .setColor('Red')
                    ]
                });
                user.inbox.shift();
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:white_check_mark: Dismissed the oldest message from \`@${ign}\`'s :envelope: **inbox**!`)
                            .setColor('Green')
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?dismissinbox command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        // Editor Commands
        if (message.content.startsWith('?editor')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType < 2) return message.reply({ embeds: [verifiedEmbed] });
                const action = message.content.split('?editor ')[1];
                const user = db[message.author.id];
                if (editors[message.author.id] == undefined) {
                    editors[message.author.id] = new CFMap('New Map', user.name);
                    editors[message.author.id].default();
                }
                if (!action) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':european_castle: Castle Fights Map Editor')
                            .setDescription(`
Welcome to the :european_castle: **Castle Fights** :map: **Map Editor**!
*This feature is only available to ${icons.verified} **Verified** people*
*A map is already prepared for you upon executing this command*

Use the \`?editor\` command with one of the following parameters to perform actions:
> \`view\` - :eye: **View the current state of the map** *(No auto-update unlike in-game)*
> \`title\` - :label: **Rename the map**
> \`clear\` - :wastebasket: **Set the whole map to empty blocks**
> \`set\` - :green_square: **Place a block on the map**
> \`fill\` - :left_right_arrow: **Bulk place blocks in a region with the same properties on the map**
> \`spawnpoint\` - ${textures.SPAWNPOINT1} **Place a spawnpoint on the map**
> \`crown\` - ${textures.CROWN1} **Place a Crown on the map**
> \`export\` - :outbox_tray: **Save your map to the servers for later importing or showcase to potentially become as official map**
> \`import\` - :inbox_tray: **Load a previously created map from the servers**

**__Map Constraints__**
* If a map's combined character length exceeds over \`3600\` characters, it's top 2 vertical Y rows will get unrendered.
* If despite the row unrender action the map still goes over the limit, it will return an error and will not render.
* There are so called **heavy blocks** (blocks that use a custom emoji for their display which takes **24** characters instead of 1)*, i.e. ${textures.EMPTY} \`Air\`, ${textures.STEEL} \`Steel\`, ${textures.STONE} \`Stone\`, ${textures.ICE} \`Ice\` and 🟦 \`Water\`
* **Please consider not using these blocks too much in your map and instead use other blocks, because every other block than the ones mentioned here take only \`1\` character**
`)
                            .setColor(embedColors[user.settings.embedcolor])
                            .setFooter({ text: `Map Editor Options | ?editor` })
                    ]
                });
                if (action == 'view') {
                    const renderedMap = editors[message.author.id].render(true);
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:map: Map Editor (Map: \`${editors[message.author.id].title}\` by \`${editors[message.author.id].author}\`)`)
                                .setDescription(`
${renderedMap}
`)
                                .setColor(embedColors[user.settings.embedcolor])
                                .setFooter({text: `Map size: ${renderedMap.length}/3600 characters (21x9 blocks of space)`})

                        ]
                    });
                }
                if (action == 'clear') {
                    editors[message.author.id].clear();
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':white_check_mark: Successfully cleared map!')
                                .setColor('Green')
                        ]
                    });
                }
                if (action.startsWith('title')) {
                    const invalidParamsEmbed = new EmbedBuilder()
                        .setTitle(':no_entry_sign: Invalid parameters!')
                        .setDescription(`
You need to specify the **title** option like this: \`?editor title mapName\`
> \`mapName\` being the name of the map **(2 to 20 characters)**
                                    `)
                        .setColor('Red')
                        .setFooter({ text: `Invalid params | ?editor set` });
                    const title = action.split('title ')[1];
                    if (!title || title.length > 20 || title.length < 2) return message.reply({ embeds: [invalidParamsEmbed] });
                    try {
                        const res = editors[message.author.id].title = title;
                        return message.reply(`\`${res}\``);
                    } catch (error) {
                        return message.reply(`\`${error}\``);
                    }
                }
                if (action.startsWith('set')) {
                    const invalidParamsEmbed = new EmbedBuilder()
                        .setTitle(':no_entry_sign: Invalid parameters!')
                        .setDescription(`
You need to specify the **set** option like this: \`?editor set x,y,id,hp,props\`
> \`x\` and \`y\` being the coordinates of the block **(ranging from 0 to 19 for X and 0 to 8 for Y)**
> \`id\` being the type of the block **(allowed are \`EMPTY, LEAF, WOOD, STONE, CACTUS, ICE, STEEL, OBSIDIAN, DECO_TREE, DECO_PALMTREE, DECO_DEADBUSH, PLAYER, CROWN, INVALID\`)**
> \`hp\` being the health of the block **(ranging from 0 to 100,000)**
> \`props\` being the extra properties of the block if needed **(i.e. player skin for player block)** __(leave as {} if empty!)__

* **Example:** If you want to set an ${skins.rgbchicken} **RGB Chicken** player block at the top left corner of the map, you do \`?editor set 0,8,PLAYER,100,{"playerID":0,"skin":"rgbchicken"}\`
                                    `)
                        .setColor('Red')
                        .setFooter({ text: `Invalid params | ?editor set` });
                    const args = action.split('set ')[1];
                    if (!args) return message.reply({ embeds: [invalidParamsEmbed] });
                    const params = args.split(',');
                    if(!params) return message.reply({ embeds: [invalidParamsEmbed] });
                    const x = parseInt(params[0]);
                    const y = parseInt(params[1]);
                    const id = params[2];
                    const hp = parseInt(params[3]);
                    let props = {};
                    try {
                        const propsJson = params.slice(4).join(',');
                        props = JSON.parse(propsJson);
                    } catch (error) {
                        return message.reply(`\`${error}\``);
                    }
                    if (isNaN(x) || isNaN(y) || !id || isNaN(hp) || !props || !args || !params) return message.reply({ embeds: [invalidParamsEmbed] });
                    try {
                        const res = editors[message.author.id].set(x, y, id, hp, props);
                        return message.reply(`\`${JSON.stringify(res)}\``);
                    } catch (error) {
                        return message.reply(`\`${error}\``);
                    }
                }
                if (action.startsWith('fill')) {
                    const invalidParamsEmbed = new EmbedBuilder()
                        .setTitle(':no_entry_sign: Invalid parameters!')
                        .setDescription(`
You need to specify the **set** option like this: \`?editor set x1,y1,x2,y2,id,hp\`
> \`x1\` and \`y1\` being the coordinates of the first corner of the block **(ranging from 0 to 19 for X and 0 to 8 for Y)**
> \`x2\` and \`y2\` being the coordinates of the second corner of the block **(ranging from 0 to 19 for X and 0 to 8 for Y)**
> \`id\` being the type of the block **(allowed are \`EMPTY, LEAF, WOOD, STONE, CACTUS, ICE, STEEL, OBSIDIAN, DECO_TREE, DECO_PALMTREE, DECO_DEADBUSH, PLAYER, CROWN, INVALID\`)**
> \`hp\` being the health of the block **(ranging from 0 to 100,000)**
*In the fill command, you cannot use the \`props\` argument for extra properties*

* **Example:** If you want set the entire map to wood blocks, you do \`?editor fill 0,0,19,8,WOOD,1000\`
                                    `)
                        .setColor('Red')
                        .setFooter({ text: `Invalid params | ?editor fill` });
                    const args = action.split('fill ')[1];
                    if (!args) return message.reply({ embeds: [invalidParamsEmbed] });
                    const params = args.split(',');
                    if (!params) return message.reply({ embeds: [invalidParamsEmbed] });
                    const x1 = parseInt(params[0]);
                    const y1 = parseInt(params[1]);
                    const x2 = parseInt(params[2]);
                    const y2 = parseInt(params[3]);
                    const id = params[4];
                    const hp = parseInt(params[5]);
                    if (isNaN(x1) || isNaN(x2) || isNaN(y1) || isNaN(y2) || !id || isNaN(hp) || !args || !params) return message.reply({ embeds: [invalidParamsEmbed] });
                    try {
                        const res = editors[message.author.id].fill(x1, x2, y1, y2, id, hp);
                        return message.reply(`\`${JSON.stringify(res)}\``);
                    } catch (error) {
                        return message.reply(`\`${error}\``);
                    }
                }
                if (action == 'export') {
                    const id = WawaUtils.rand('0-9', 10);
                    const mapName = `${editors[message.author.id].title}-${id}`.replace(allowRegex, '-');
                    await WawaUtils.editjsonf(`./maps/${mapName}.json`, editors[message.author.id]);
                    return message.reply({
                        content: `
:white_check_mark: **Successfully saved map as ID \`${mapName}\`**
-# Please remember this ID and save it somewhere for the future if you want to import this map in the editor again or potentially request for it to get added as an official map.
`
                    });
                }
                if (action.startsWith('import')) {
                    const args = action.split('import ')[1];
                    if (!args) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(':no_entry_sign: Specify a Map ID to import!')
                                .setColor('Red')
                        ]
                    });
                    const file = await WawaUtils.readf(`./maps/${args.replace(allowRegex, '-')}.json`);
                    if (!file) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This map doesn't exist!`)
                                .setColor('Red')
                        ]
                    });
                    let author = 'Unknown Author';
                    try {
                        const f = JSON.parse(file);
                        author = f.author;
                    } catch (error) { 

                    };
                    editors[message.author.id].import(file);
                    const loadedMap = editors[message.author.id];
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:white_check_mark: Loaded \`${loadedMap.title}\` by \`@${author}\` to the editor!`)
                                .setColor('Green')
                                .setFooter({text: `${args}.json has been loaded into the editor! | ?editor import`})
                        ]
                    });
                }
                if (action.startsWith('spawnpoint')) {
                    const invalidParamsEmbed = new EmbedBuilder()
                        .setTitle(':no_entry_sign: Invalid parameters!')
                        .setDescription(`
* In order to use the \`?editor spawnpoint\` command, you need to specify ${textures.SPAWNPOINT1} **Spawnpoint ID** and X and Y coordinates of it
* __Example: \`?editor spawnpoint 1,5,5\`__ *(Set the Host's spawnpoint [left side] to be 5 blocks from the border and on standard map elevation)*
* The first argument is Player ID, which is either \`1\` for Game Host or \`2\` for Opponent
* The other two are X and Y that must not exceed the map size (min X \`1\` Y \`1\`, max X \`20\`, \`9\`)
                            `)
                        .setColor('Red');
                    const args = action.split('spawnpoint ')[1];
                    if (!args) return message.reply({ embeds: [invalidParamsEmbed] });
                    const params = args.split(',');
                    const id = params[0];
                    const x = parseInt(params[1]);
                    const y = parseInt(params[2]);
                    if ((id !== '1' && id !== '2') || !id || !x || !y || isNaN(x) || isNaN(y) || x < 1 || x > 20 || y < 1 || y > 9) return message.reply({ embeds: [invalidParamsEmbed] });
                    let playerID = 0;
                    if (id == '2') playerID = 1;
                    let placeTo = { x: x, y: y };
                    if (placeTo === editors[message.author.id].settings.crowns[0] ||
                        placeTo === editors[message.author.id].settings.crowns[1]) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This block is already occupied by a ${textures.CROWN1} Crown!`)
                                .setColor('Red')
                        ]   
                        });
                    if (placeTo === editors[message.author.id].settings.spawnpoints[0]) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This block is already occupied by a ${textures.SPAWNPOINT1} Player 1 Spawnpoint!`)
                                .setColor('Red')
                        ]
                    });
                    if (placeTo === editors[message.author.id].settings.spawnpoints[1]) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This block is already occupied by a ${textures.SPAWNPOINT2} Player 2 Spawnpoint!`)
                                .setColor('Red')
                        ]
                    });
                    editors[message.author.id].settings.spawnpoints[playerID] = placeTo;
                    editors[message.author.id].set(x, y, 'EMPTY', 0, {});
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:white_check_mark: Set Player \`${id}\`'s ${textures['SPAWNPOINT' + id]} Spawnpoint to \`${x}, ${y}\``)
                                .setColor('Green')
                        ]
                    });
                }
                if (action.startsWith('crown')) {
                    const invalidParamsEmbed = new EmbedBuilder()
                        .setTitle(':no_entry_sign: Invalid parameters!')
                        .setDescription(`
* In order to use the \`?editor crown\` command, you need to specify :bust_in_silhouette: **Player ID** and X and Y coordinates of where the crown should be
* __Example: \`?editor crown 1,5,5\`__ *(Set the Host's crown [left side] to be 5 blocks from the border and on standard map elevation)*
* The first argument is Player ID, which is either \`1\` for Game Host or \`2\` for Opponent
* The other two are X and Y that must not exceed the map size (min X \`1\` Y \`1\`, max X \`20\`, \`9\`)
                            `)
                        .setColor('Red');
                    const args = action.split('crown ')[1];
                    if (!args) return message.reply({ embeds: [invalidParamsEmbed] });
                    const params = args.split(',');
                    const id = params[0];
                    const x = parseInt(params[1]);
                    const y = parseInt(params[2]);
                    if ((id !== '1' && id !== '2') || !id || !x || !y || isNaN(x) || isNaN(y) || x < 1 || x > 20 || y < 1 || y > 9) return message.reply({ embeds: [invalidParamsEmbed] });
                    let playerID = 0;
                    if (id == '2') playerID = 1;
                    let placeTo = { x: x, y: y };
                    if (placeTo === editors[message.author.id].settings.crowns[0] ||
                        placeTo === editors[message.author.id].settings.crowns[1]) return message.reply({
                            embeds: [
                                new EmbedBuilder()
                                    .setTitle(`:no_entry_sign: This block is already occupied by a ${textures.CROWN1} Crown!`)
                                    .setColor('Red')
                            ]
                        });
                    if (placeTo === editors[message.author.id].settings.spawnpoints[0]) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This block is already occupied by a ${textures.SPAWNPOINT1} Player 1 Spawnpoint!`)
                                .setColor('Red')
                        ]
                    });
                    if (placeTo === editors[message.author.id].settings.spawnpoints[1]) return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`:no_entry_sign: This block is already occupied by a ${textures.SPAWNPOINT2} Player 2 Spawnpoint!`)
                                .setColor('Red')
                        ]
                    });
                    editors[message.author.id].settings.spawnpoints[playerID] = placeTo;
                    editors[message.author.id].set(x, y, 'CROWN', 200, { playerID: playerID });
                    return message.reply({
                        embeds: [
                            new EmbedBuilder()
                                .setTitle(`${textures.CROWN1} Set Player \`${id}\`'s ${textures.CROWN1} Crown to \`${x}, ${y}\``)
                                .setColor('Green')
                        ]
                    });
                }
            } catch (error) {
                console.error(`Failed to process ?editor command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        // Account Commands
        if (message.content.startsWith('?request')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (!db[message.author.id].canUseRequest) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: You are banned from creating requests!')
                            .setDescription(`This usually happens when you repeatedly creating requests that do not have meanings or are spam, especially in mass scale`)
                            .setColor('Red')
                            .setFooter({text: `?request | Uh yeah you're just banned from support idk that's really your fault`})
                    ]
                });
                if (db[message.author.id].requestTs > Date.now()) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: You are on a cooldown!')
                            .setDescription(`You can make a request only once in 24 hours, you have already made one, you can create another request <t:${Math.floor(db[message.author.id].requestTs / 1000)}:R>`)
                            .setColor('Red')
                            .setFooter({text: `?request | Already another request?`})
                    ]
                });
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':envelope: Submit a Request')
                            .setDescription(`
* Submit a Support Ticket to the in-game ${icons.mod} **Moderators** to resolve any kinds of issues or questions
* Select a category with the buttons below to **open a modal with the specified category and enter your text:**
*(Upon sending a request, you will receive the response in your :inbox_tray: \`?inbox\`)*
> :bust_in_silhouette: **Username Change:** Submit a request to change your in-game display name and username, please make sure to specify both in your request
> ${icons.verified} **Request Verification:** Submit a request to obtain the ${icons.verified} **Verified** badge, you can learn more about the requirements and perks in \`?info badges\`
> :warning: **Report a Player:** Submit a request to report a player for breaking the rules, i.e. boosting or exploiting bugs, successful reports have a potential reward of up to **1,000** ${icons.coin}
> :hammer: **Ban Appeal:** If you have been banned, submit a request to ask to be unbanned, this applies mainly to permanent bans, but even temporary ones can be shortened
> :map: **Submit Official Map:** If you are ${icons.verified} **Verified** and have made a map using the \`?editor\` that you think is appropriate enough to become one of the official maps in rotation, you can submit a request
> :bulb: **Suggest a Feature:** If you have any ideas on what to add into the game, submit them here
> ${icons.github} **Claim GitHub Reward:** If you have completed the steps in \`?freecoins\`, submit a request here to show proof and claim your reward
> 👥 **Whitelist a new account:** If you have a friend who has an account younger than a month but is a legitimate discord user, you can submit a request to create an account for them already
> :repeat: **Transfer progress:** If you want to transfer your Castle Fights account data to a different Discord account, or you are unable to access your account, you can submit a request to transfer your progress, before this, you will need your account's Transfer ID, which is obtained from \`?transfer\`
> :question: **Other:** If you have any other requests that are not listed above, use this category
                            `)
                            .setColor('Blue')
                            .setFooter({text: `?request | Submit a Request`})
                    ],
                    components: [
                        new ActionRowBuilder().addComponents(
                            new ButtonBuilder()
                                .setEmoji('👤')
                                .setLabel('Username Change')
                                .setStyle('Secondary')
                                .setCustomId('request_userchange_' + message.author.id),
                            new ButtonBuilder()
                                .setEmoji(icons.verified)
                                .setLabel('Request Verification')
                                .setStyle('Secondary')
                                .setCustomId('request_verification_' + message.author.id),
                            new ButtonBuilder()
                                .setEmoji('⚠️')
                                .setLabel('Report a Player')
                                .setStyle('Danger')
                                .setCustomId('request_report_' + message.author.id),
                            new ButtonBuilder()
                                .setEmoji('🔨')
                                .setLabel('Ban Appeal')
                                .setStyle('Primary')
                                .setCustomId('request_appeal_' + message.author.id),
                            new ButtonBuilder()
                                .setEmoji('🗺️')
                                .setLabel('Submit Official Map')
                                .setStyle('Secondary')
                                .setCustomId('request_map_' + message.author.id),
                        ),
                        new ActionRowBuilder().addComponents(
                            new ButtonBuilder()
                                .setEmoji('💡')
                                .setLabel('Suggest a Feature')
                                .setStyle('Primary')
                                .setCustomId('request_feature_' + message.author.id),
                            new ButtonBuilder()
                                .setEmoji(icons.github)
                                .setLabel('Claim GitHub Reward')
                                .setStyle('Success')
                                .setCustomId('request_github_' + message.author.id),
                            new ButtonBuilder()
                                .setEmoji('👥')
                                .setLabel('Whitelist a new account')
                                .setStyle('Secondary')
                                .setCustomId('request_whitelist_' + message.author.id),
                                new ButtonBuilder()
                                .setEmoji('🔁')
                                .setLabel('Transfer progress')
                                .setStyle('Secondary')
                                .setCustomId('request_transfer_' + message.author.id),
                            new ButtonBuilder()
                                .setEmoji('❓')
                                .setLabel('Other')
                                .setStyle('Secondary')
                                .setCustomId('request_other_' + message.author.id),

                        )
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?request command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?whitelist')) {
            try {
                const ign = message.content.split('?whitelist ')[1];
                if (!ign) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':bust_in_silhouette: Whitelist Command')
                            .setDescription(`
* This command serves for people whose accounts are **less than a month old**
* Because the \`?register\` requirement is for your account to be older than a month, you cannot register if it's too young
* However if you have a friend who already has an account registered on :european_castle: **Castle Fights**, they can \`?request\` to whitelist you into the game regardless of your account's age if you're a new discord user looking to play or something happened to your previous account and you had to make a new one
* **The correct usage of this command is \`?whitelist <your-future-ign>\`, it follows the same rules as the \`?register\` command**
* Once you submit your IGN you wish to use with this command and your friend submits a requesst to whitelist you and it gets accepted, your account will automatically be made with specified username!
`)
                            .setColor('Green')
                            .setFooter({text: `?whitelist | idk what to actual put as the footer this time to be honest`})
                    ]
                });
                if (db[message.author.id]) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':no_entry_sign: You already have an account!')
                            .setColor('Red')
                    ]
                });
                if (allowRegex.test(ign) || ign.length < 2 || ign.length > 20) return message.reply({
                    embeds: [
                        new EmbedBuilder()
                        .setTitle(':no_entry_sign: Your name contains invalid characters or does not meet the length of 2-20 characters!')
                        .setColor('Red')
                    ]
                });
                wh.whitelist.send({content: `**:bust_in_silhouette: Whitelist | User <@${message.author.id}> (${message.author.username}) wants to be whitelisted as: \`${ign}\`**`});
                return message.reply({content: `:white_check_mark: Chose whitelist IGN as **${ign}** (\`@${ign.toLowerCase().replaceAll(' ', '-')}\`)`});
            } catch (error) {
                console.error(`Failed to process ?whitelist command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?transfer')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':repeat: Transferring Accounts')
                            .setDescription(`
* This command serves for you to view your **Transfer ID**, a unique identificator for each user to verify their identity when transferring their progress
* This command is essential for the fact that if you lose your main account and want to get your :european_castle: **Castle Fights** account data back, you will need to:
> - Know the Transfer ID of this account already
> - Submit a \`?request\` on your new account with the Transfer ID specified
* This is also useful if you wish to move Discord accounts, since your account data is based on your ID and your In-Game Name is just an identifier
* **Click the button below to view your Transfer ID!**
* **Please make sure to never share this ID without anyone and make sure to save it somewhere so you can use it later!**
`)
                            .setColor('Red')
                            .setFooter({text: `?transfer | Press the button to view your ID`})
                    ], components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setCustomId('transfer_' + message.author.id)
                                    .setLabel('View')
                                    .setEmoji('👁️')
                                    .setStyle('Danger')
                        )
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?transfer command at ${message.channel.id}: ${error}`);
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        if (message.content.startsWith('?inbox')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                let inboxContents = '';
                let unsentInfo = '';
                if (db[message.author.id].inbox.length <= 0) inboxContents = 'Your inbox is empty. Messages will appear here from account actions, i.e. response to support tickets, getting data reverted, transfering accounts or getting banned. Additionally updates will show up here too!'
                if (db[message.author.id].inbox.length >= 5) unsentInfo = `\n⛔ **Your inbox is full! Please dismiss atleast one message otherwise you will not be able to receive any more messages. \`${db[message.author.id].inboxFails}\` messages have failed to send to you so far.**`;
                db[message.author.id].inbox.forEach(msg => {
                    let author;
                    if (msg.author == 'system') {
                        author = 'Castle Fights ' + icons.verified;
                    } else {
                        const authorUser = db[names[msg.author]?.id];
                        if (!authorUser) {
                            author = `Deleted User`
                        } else {
                            author = `${names[msg.author].display}${displayBadge('mod', authorUser.badges.mod)}${displayBadge('verified', authorUser.badges.mod)}${displayBadge('challenger', authorUser.badges.challenger)}${displayBadge('crafter', authorUser.badges.crafter)}`;
                        }
                    }
                    inboxContents +=
                        `
**━━━━━━━━━━━━━━━━━━━━━━━━━**
**Author:** ${author}
**Sent at:** <t:${Math.floor(msg.ts/1000)}:R>
**Text:**
\`\`\`
${msg.text}
\`\`\`
                    `
                });
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':inbox_tray: Inbox of ' + db[message.author.id].display)
                            .setDescription(`
*${db[message.author.id].inbox.length}/5 messages in inbox*${unsentInfo}
${inboxContents}
`)
                            .setColor(embedColors[db[message.author.id].settings.embedcolor])
                            .setFooter({ text: `?inbox | ${(db[message.author.id].inbox.length / 5) * 100}% of inbox space used` })
                    ], components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setCustomId('inboxDismiss_all_' + message.author.id)
                                    .setLabel('Dismiss All')
                                    .setStyle('Danger'),
                                new ButtonBuilder()
                                    .setCustomId('inboxDismiss_latest_' + message.author.id)
                                    .setLabel('Dismiss Latest')
                                    .setStyle('Danger'),
                                new ButtonBuilder()
                                    .setCustomId('inboxDismiss_oldest_' + message.author.id)
                                    .setLabel('Dismiss Oldest')
                                    .setStyle('Danger'),

                            )
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?inbox command at ${message.channel.id}: ${error}`)
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
        // Server Commands
        if (message.content.startsWith('?host')) {
            try {
                if (db[message.author.id] == undefined) return message.reply({ embeds: [noAccountEmbed] });
                if (db[message.author.id].accountType == -1) return message.reply({ embeds: [deletedEmbed] });
                if (db[message.author.id].accountType == -2) return message.reply({ embeds: [bannedEmbed] }); 
                return message.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle('🗄️ Hosting a Game')
                            .setDescription(`
# \`Select the type of game using the buttons below:\`
:earth_africa: **Public** - *The game will show in the public server list and anyone will be able to join, you **WILL** be awarded for your performance*
-# *Anyone is also able to spectate this game using the \`?spectate\` command, you can only change this behavior by setting your game to :lock: **Private***
:lock: **Private** - *Your game will NOT show in the public server list and the only way for your opponent to join is if they know the invite code, you will **NOT** be awarded for your performance*
-# :map: In :lock: **Private** games, you can select a Custom Map to play, if you know the ID of a Custom Map, you can enter it as an option when hosting a game of this type. All Custom Map IDs are [here](https://github.com/set399/CastleFights/blob/master/maps/)
`)
                            .setColor('Green')
                            .setFooter({text: `Pick one of the buttons below | ?host`})
                    ],
                    components: [
                        new ActionRowBuilder()
                            .addComponents(
                                new ButtonBuilder()
                                    .setCustomId('host_public_' + message.author.id)
                                    .setLabel('Public')
                                    .setEmoji('🌍')
                                    .setStyle('Secondary'),
                                new ButtonBuilder()
                                    .setCustomId('host_private_' + message.author.id)
                                    .setLabel('Private')
                                    .setEmoji('🔒')
                                    .setStyle('Secondary')
                        )
                    ]
                });
            } catch (error) {
                console.error(`Failed to process ?host command at ${message.channel.id}: ${error}`)
                queues.errors.push(errorEmbed(message.author, message.channel, message.content, 'command', error));
            }
        }
    }); 

cl.on('interactionCreate', async interaction => {
    // Logger
    if (interaction.isButton()) {
        queues.commands.push(new EmbedBuilder()
            .setTitle('🖱️ Button Pressed: `' + interaction.customId + '`')
            .setDescription(`
:bust_in_silhouette: **User:** \`@${interaction.user.username}\` (${interaction.user.globalName}) (<@${interaction.user.id}>)
:calendar: **Pressed at:** <t:${Math.floor(Date.now() / 1000)}:R>
:link: **Custom ID:**
\`\`\`
${interaction.customId}
\`\`\`
                    `)
            .setColor(whColors.commands)
            .setFooter({ text: `?${interaction.customId} | @${interaction.user.username} (${interaction.user.id})` })
        );
    }
    if (interaction.isModalSubmit()) {
        queues.commands.push(new EmbedBuilder()
            .setTitle('📋 Modal Completed: `' + interaction.customId + '`')
            .setDescription(`
:bust_in_silhouette: **User:** \`@${interaction.user.username}\` (${interaction.user.globalName}) (<@${interaction.user.id}>)
:calendar: **Completed at:** <t:${Math.floor(Date.now() / 1000)}:R>
:link: **Custom ID:**
\`\`\`
${interaction.customId}
\`\`\`
📊 **Values:**
\`\`\`
${Array.from(interaction.fields.fields.values())
.map(field => `(${field.customId}): ${field.value || 'None'}`)}
\`\`\`
                    `)
            .setColor(whColors.commands)
            .setFooter({ text: `?${interaction.customId} | @${interaction.user.username} (${interaction.user.id})` })
        );
    }
    // Settings
    if (interaction.isButton() && interaction.customId.startsWith('settings')) {
        try {
            const parts = interaction.customId.split('_')
            const category = parts[1];
            const action = parts[2];
            const user = parts[3];
            if (interaction.user.id == user) {
                if (category == 'levelicon') {
                    const lvl = parseInt(action.split('lvl')[1]);
                    db[user].levelIcon = lvl;
                    interaction.message.delete();
                    if (!inGame.has(interaction.channel.id)) interaction.channel.send(`:white_check_mark: Set **Level Icon** to ${icons['lvl' + lvl]} **Level ${lvl}**`);
                    return interaction.deferUpdate();
                }
                if (category == 'embedcolor') {
                    db[user].settings.embedcolor = action;
                    interaction.message.delete();
                    if (!inGame.has(interaction.channel.id)) interaction.channel.send(`:white_check_mark: Set **Embed Color** to **${displayEmbedColor(embedColors[action])}**`);
                    return interaction.deferUpdate();
                }
                if (category == 'profileviews') {
                    db[user].settings.profileviews = !db[user].settings.profileviews;
                    interaction.message.delete();
                    if (!inGame.has(interaction.channel.id)) interaction.channel.send(`:white_check_mark: Set **Profile Views** to ${db[user].settings.profileviews ? ':white_check_mark: **Enabled**' : '✖️ **Disabled**'}`);
                    return interaction.deferUpdate();
                }
                if (category == 'anonmode') {
                    db[user].settings.anonymous = !db[user].settings.anonymous;
                    interaction.message.delete();
                    if (!inGame.has(interaction.channel.id)) interaction.channel.send(`:white_check_mark: Set **Anonymous Mode** to ${db[user].settings.profileviews ? ':white_check_mark: **Enabled**' : '✖️ **Disabled**'}`);
                    return interaction.deferUpdate();
                }

            }
            return interaction.deferUpdate();
        } catch (error) {
            console.error(`Failed to process settings (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    // Server Interactions
    if (interaction.isButton() && interaction.customId.startsWith('host_')) {
        try {
            const parts = interaction.customId.split('_');
            const type = parts[1];
            const id = parts[2];
            if (id !== interaction.user.id) return await interaction.reply({ content: `:no_entry_sign: **This is not your message! Run your own \`?host\` command!! ;<**`, flags: 64 });
            if (db[interaction.user.id] == undefined) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account! (How tf did you run this command tho)**`, flags: 64 });
            if (db[interaction.user.id].accountType == -1) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account! (How tf did you run this command tho)**`, flags: 64 });
            if (db[interaction.user.id].accountType == -2) return await interaction.reply({ content: `:no_entry_sign: **You have been banned from Castle Fights! (How tf did you run this command tho)**`, flags: 64 });
            if (currentGame[interaction.user.id]) return await interaction.reply({content: `:no_entry_sign: **You are already in a game!**`, flags: 64});
            const modal = new ModalBuilder()
                .setCustomId('hostModal_' + type + '_' + id)
                .setTitle('Hosting a Game (' + type + ')');
            const mapPicker = new LabelBuilder()
                .setLabel('Select a Map')
                .setRadioGroupComponent((options) =>
                    options.setCustomId('map').addOptions([
                        { label: 'Ground', value: 'Ground', description: 'A regular plains-themed map with destructible trees', default: true },
                        { label: 'Bridge', value: 'Bridge', description: 'A map of 2 islands connected by a bridge out of destructible stone blocks' },
                        { label: 'Desert', value: 'Desert', description: 'A hilly desert map with destructible cacti in the middle that also deal damage' }
                    ]),
                );
            /*
            const gamemodePicker = new LabelBuilder()
                .setLabel('Select a Gamemode')
                .setRadioGroupComponent((options) =>
                    options.setCustomId('hostOption_gamemodeSelect_' + interaction.user.id).addOptions([
                        { label: 'Classic', value: 'classic', description: 'The default gamemode, destroy the crown of your opponent and kill them', default: true }
                    ]),
                );
                */
            const optionsPicker = new LabelBuilder()
                .setLabel('Select additional settings')
                .setCheckboxGroupComponent((checkboxes) =>
                    checkboxes.setCustomId('options').setRequired(false).addOptions([
                        { label: 'Disable Fancy Garden', value: 'disableFancyGarden', description: `Disable an exploration biome which gives additional items and can be considered too overpowered.` },
                        { label: 'Hide Identities in lobby', value: 'hideIdentities', description: 'Hide the name, badges and stats of both players in the lobby to prevent evading' },
                        { label: 'Show Events', value: 'showEvents', description: 'Log kills and different game events in the embed of the game' },
                        { label: 'Disable Utility items', value: 'disableUtils', description: 'Disable Firecracker, Bomb and Powerful Bomb' }
                    ]),
                );
            const components = [mapPicker, optionsPicker];
            if (type == 'private') {
                const customMapPicker = new LabelBuilder()
                    .setLabel('Or enter a Custom Map ID...')
                    .setTextInputComponent((input) =>
                        input
                            .setCustomId('customMap')
                            .setStyle('Short')
                            .setRequired(false)
                            .setMinLength(2)
                            .setMaxLength(50)
                    );
                components.splice(1, 0, customMapPicker)
            };
            modal.addLabelComponents(...components);
            await interaction.showModal(modal);

        } catch (error) {
            console.error(`Failed to process host (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isModalSubmit() && interaction.customId.startsWith('hostModal_')) {
        try {
            const parts = interaction.customId.split('_');
            const type = parts[1];
            const id = parts[2];
            if (id !== interaction.user.id) return await interaction.reply({ content: `:no_entry_sign: **This is not your message! Run your own \`?host\` command!! ;<**`, flags: 64 });
            if (db[interaction.user.id] == undefined) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account! (How tf did you run this command tho)**`, flags: 64 });
            if (db[interaction.user.id].accountType == -1) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account! (How tf did you run this command tho)**`, flags: 64 });
            if (db[interaction.user.id].accountType == -2) return await interaction.reply({ content: `:no_entry_sign: **You have been banned from Castle Fights! (How tf did you run this command tho)**`, flags: 64 });
            if (currentGame[interaction.user.id]) return await interaction.reply({ content: `:no_entry_sign: **You are already in a game!**`, flags: 64 });
            let customMap;
            let options = interaction.fields.getCheckboxGroup('options') || [];
            if (type == 'private' && interaction.fields.getTextInputValue('customMap')) customMap = interaction.fields.getTextInputValue('customMap');
            let mapID = customMap;
            if(!mapID || mapID == '') mapID = interaction.fields.getRadioGroup('map')
            let mapData = await WawaUtils.readf(`./maps/${mapID.replace(allowRegex, '-') }.json`);
            if (!await WawaUtils.readf(`./maps/${mapID.replace(allowRegex, '-')}.json`)) { 
                return await interaction.reply({embeds: [
                new EmbedBuilder()
                        .setTitle(':no_entry_sign: This map doesn\'t exist!')
                        .setColor('Red')
                ], flags: 64});
            }
            const code = WawaUtils.rand('all', 5);
            servers.set(code, new CFServer(type, code, 'CLASSIC', !options.includes('disableFancyGarden'), options.includes('hideIdentities'), options.includes('showEvents'), options.includes('disableUtils'), {ign: db[id].name, nick: db[id].display, level: getLevel(db[id].xp).level, levelIcon: db[id].levelIcon,skin: db[id].skin}, undefined, mapData));
            /* interaction.channel.send({files: [
                new AttachmentBuilder(Buffer.from(JSON.stringify(server), 'utf-8'), {name: 'server.json'})
            ]
            }); */
            interaction.deferUpdate();
            if (!servers.get(code)) return await interaction.channel.send({embeds: [
                new EmbedBuilder()
                    .setTitle(`:file_cabinet: Server \`${code}\` (${type == 'public' ? '🌍' : ':lock:'} ${type == 'public' ? 'Public' : 'Private'})`)
                    .setDescription(`
Failed to host the server.
The server has been deleted, please re-host it.
`)
                    .setColor('Red')
                    .setFooter({text: `#${code} failed to host`})
            ]
            });
            currentGame[interaction.user.id] = code;
            interaction.message.delete();
            if(!inGame.has(interaction.channel.id)) return await interaction.channel.send({ 
                embeds: [
                    new EmbedBuilder()
                        .setTitle(`:file_cabinet: Server \`${code}\` (${type == 'public' ? '🌍' : ':lock:'} ${type == 'public' ? 'Public' : 'Private'})`)
                        .setDescription(`
**:map: Map: ${mapDisplayIcon(servers.get(code).map.title)} \`${servers.get(code).map.title}\`**
**:video_game: Gamemode: ${gamemodeDisplayIcon(servers.get(code).gamemode)} \`${gamemodeDisplay(servers.get(code).gamemode)}\`**
**:gear: Settings:** 
* \`Fancy Garden ${servers.get(code).settings.fancyGardenEnabled == true ? '✅' : '🚫'}\`
* \`Show Identities ${!servers.get(code).settings.hideIdentities == true ? '✅' : '🚫'}\`
* \`Show Events ${servers.get(code).settings.showEvents == true ? '✅' : '🚫'}\`
* \`Utilities ${!servers.get(code).settings.disableUtils == true ? '✅' : '🚫'}\`
# :busts_in_silhouette: Players: \`${servers.get(code).players.length}/2\` (${servers.get(code).players.length > 1 ? '✅' : '🚫'} *${servers.get(code).players.length > 1 ? 'Can' : 'Cannot'} start*)
${skins[servers.get(code).players[0].skin]} **${servers.get(code).players[0].displayUser}** - Player 1 (Host)
> ${icons['lvl' + servers.get(code).players[0].levelIcon]} \`Level ${servers.get(code).players[0].level}\`
> ${icons.coin} \`${db[names[servers.get(code).players[0].user].id].coins} coins\` 
> :trophy: \`${db[names[servers.get(code).players[0].user].id].wins} wins\` (${Math.floor((db[names[servers.get(code).players[0].user].id].wins / db[names[servers.get(code).players[0].user].id].games)*100) || 0}%)
:question_mark: *Empty slot* - Player 2 (Opponent)
Nobody has joined this game yet.

Type \`?lobby\` to view this menu again!
                        `)
                        .setColor(servers.get(code).players.length > 1 ? 'Green' : 'Red')
                        .setFooter({text: `Server ${code} | ${servers.get(code).players.length}/2 players | Viewing as @${db[interaction.user.id].name}`})
                ],
                components: [
                new ActionRowBuilder()
                .addComponents(
                        new ButtonBuilder()
                        .setStyle('Success')
                        .setCustomId(`game_start_${code}_${interaction.user.id}`)
                        .setLabel('Start Game')
                        .setEmoji('▶'),
                        new ButtonBuilder()
                        .setStyle('Danger')
                        .setCustomId(`game_leave_${code}_${interaction.user.id}`)
                        .setLabel('End Game')
                        .setEmoji('🚪'),
                    new ButtonBuilder()
                        .setStyle('Secondary')
                        .setCustomId(`game_refresh_${code}_${interaction.user.id}`)
                        .setEmoji('🔁')
                )
                ]
            })
        } catch (error) {
            console.error(`Failed to process host modal (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    // Game Interactions
    // sweepy -w-
    // User Interactions
    if (interaction.isButton() && interaction.customId.startsWith('transfer_')) {
        try {
            const id = interaction.customId.split('transfer_')[1];
            if (!id) return;
            if (interaction.user.id !== id) return await interaction.reply({ content: `:no_entry_sign: **This is not your message! Please run the \`?transfer\` command yourself to view your Transfer ID!**`, flags: 64 });
            if (db[interaction.user.id] == undefined) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account!**`, flags: 64 });
            return await interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setTitle(':lock: Your Transfer ID')
                        .setDescription(`
**Click the spoiler below to view your Transfer ID!**
:arrow_down::arrow_down::arrow_down::arrow_down::arrow_down:
||\`${db[id].transferID}\`||
:arrow_up::arrow_up::arrow_up::arrow_up::arrow_up:
:exclamation: ***__Please make sure to save this somewhere where you can access it if anything happens to your Discord account!__***
                    `)
                        .setColor('Yellow')
                        .setFooter({ text: `?transfer | Save your Transfer ID!` })
                ], flags: 64
            });
        } catch (error) {
            console.error(`Failed to process transfer (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isButton() && interaction.customId.startsWith('register_')) {
        try {
            const id = interaction.customId.split('register_')[1];
            if (!id) return;
            if (inGame.has(interaction.channel.id)) return await interaction.reply({content: `:no_entry_sign: **There is an ongoing game in this channel, please wait for it to end and click the button again or run the \`?register\` command in a different channel**`, flags: 64});
            if (interaction.user.id !== id) return await interaction.reply({content: ':no_entry_sign: **This is not your message! Please type \`?register\` yourself to be able to execute it!**', flags: 64});
            if (db[interaction.user.id]) return await interaction.reply({content: `:no_entry_sign: **You are already registered as \`@${db[interaction.user.id].name}\`**`, flags: 64}); 
            const modal = new ModalBuilder()
                .setCustomId('registerModal_' + id)
                .setTitle('Register to Castle Fights');
                const registerInput = new TextInputBuilder()
                .setCustomId('registerInput_' + id)
                .setLabel('Enter your in-game name (display name)')
                .setStyle('Short')
                .setRequired(true)
                .setMinLength(2)
                .setMaxLength(20)
                const modalRow = new ActionRowBuilder().addComponents(registerInput);
                modal.addComponents(modalRow);
                await interaction.showModal(modal);

        } catch (error) {
            console.error(`Failed to process register (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isButton() && interaction.customId.startsWith('request_')) {
        try {
            const parts = interaction.customId.split('_');
            const category = parts[1];
            const user = parts[2];
            if (!user) return;
            if (!db[user].canUseRequest) return await interaction.reply({content: `:no_entry_sign: **You are banned from creating requests!**`, flags: 64});
            if (db[user] == undefined) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account!**`, flags: 64 });
            if (db[user].requestTs > Date.now()) return await interaction.reply({content: `:no_entry_sign: **You have already have made a request in the past 24 hours, you can create a new one: <t:${Math.floor(db[user].requestTs/1000)}:R>**`, flags: 64});
            if (interaction.user.id !== user) return await interaction.reply({content: `:no_entry_sign: **This is not your command! Run your own \`?request\` to submit a Request**`, flags: 64});
            const modal = new ModalBuilder()
                .setCustomId('requestModal_' + category + '_' + user)
                .setTitle(`${requestCategory[category]} request`);
            const requestInput = new TextInputBuilder()
                .setCustomId('requestText_' + user)
                .setLabel(`Enter the text for your request`)
                .setStyle('Paragraph')
                .setRequired(true)
                .setMinLength(2)
                .setMaxLength(500)
            const modalRow = new ActionRowBuilder().addComponents(requestInput);
            modal.addComponents(modalRow);
            await interaction.showModal(modal);
        } catch (error) {
            console.error(`Failed to process request (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isButton() && interaction.customId.startsWith('ban_')) {
        try {
            const parts = interaction.customId.split('_');
            const user = parts[1];
            const banUser = parts[2];
            if (!user) return;
            if (db[user] == undefined) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account!**`, flags: 64 });
            if (db[user].accountType < 3) return await interaction.reply({ content: `:no_entry_sign: **You do not have permissions to execute this command!**`, flags: 64 });
            if (db[banUser] == undefined) return await interaction.reply({ content: `:no_entry_sign: **This user doesn't exist!**`, flags: 64 });
            if (interaction.user.id !== user) return await interaction.reply({ content: `:no_entry_sign: **This is not your command!**`, flags: 64 });
            const modal = new ModalBuilder()
                .setCustomId('banModal_' + user + '_' + banUser)
                .setTitle(`Ban ${db[banUser].display}`);
            const banReason = new TextInputBuilder()
                .setCustomId('banReason_' + user)
                .setLabel(`Enter the reason to ban this user`)
                .setStyle('Short')
                .setRequired(true)
                .setMinLength(2)
                .setMaxLength(200)
            const modalRow = new ActionRowBuilder().addComponents(banReason);
            modal.addComponents(modalRow);
            await interaction.showModal(modal);
        } catch (error) {
            console.error(`Failed to process ban (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isButton() && interaction.customId.startsWith('inboxDismiss_')) {
        try {
            const parts = interaction.customId.split('_');
            const action = parts[1];
            const user = parts[2];
            if (db[user] == undefined) return await interaction.reply({ content: `:no_entry_sign: **You do not have a Castle Fights account! Create one with the \`?register\` command!**`, flags: 64 });
            if (user !== interaction.user.id) return await interaction.reply({ content: `:no_entry_sign: **This is not your inbox! Open your own with the :inbox_tray: \`?inbox\` command!**`, flags: 64 });
            if (db[user].inbox.length < 1) return await interaction.reply({ content: ` :inbox_tray: **Your inbox is empty!**`, flags: 64 });
            if (action == 'all') {
                const count = db[user].inbox.length;
                db[user].inbox = [];
                return await interaction.reply({ content: `:wastebasket: **Cleared \`${count}\` messages from your inbox! Check your updated inbox by running the command again!**`, flags: 64 });
            }
            if (action == 'oldest') {
                const count = db[user].inbox.length;
                db[user].inbox.shift();
                return await interaction.reply({ content: `:wastebasket: **Cleared \`1\` message (oldest) from your inbox! Check your updated inbox by running the command again!**`, flags: 64 });
            }
            if (action == 'latest') {
                const count = db[user].inbox.length;
                db[user].inbox.pop();
                return await interaction.reply({ content: `:wastebasket: **Cleared \`1\` message (latest) from your inbox! Check your updated inbox by running the command again!**`, flags: 64 });
            }
        } catch (error) {
            console.error(`Failed to process inboxDismiss (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isButton() && interaction.customId.startsWith('send_')) {
        try {
            const parts = interaction.customId.split('_');
            const sendUser = parts[1];
            const user = parts[2];
            if (!user) return;
            if (db[user] == undefined) return await interaction.reply({ content: `:no_entry_sign: **You do not have an account!**`, flags: 64 });
            if (db[user].accountType < 3) return await interaction.reply({ content: `:no_entry_sign: **You do not have permissions to execute this command!**`, flags: 64 });
            if (db[sendUser] == undefined) return await interaction.reply({ content: `:no_entry_sign: **This user doesn't exist!**`, flags: 64 });
            if (interaction.user.id !== user) return await interaction.reply({ content: `:no_entry_sign: **This is not your command!**`, flags: 64 });
            const modal = new ModalBuilder()
                .setCustomId('sendModal_' + sendUser + '_' + user)
                .setTitle(`Send a message to ${db[sendUser].display}`);
            const text = new TextInputBuilder()
                .setCustomId('sendText_' + user)
                .setLabel(`Enter the text to send to this user`)
                .setStyle('Paragraph')
                .setRequired(true)
                .setMinLength(2)
                .setMaxLength(300)
            const modalRow = new ActionRowBuilder().addComponents(text);
            modal.addComponents(modalRow);
            await interaction.showModal(modal);
        } catch (error) {
            console.error(`Failed to process send (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isModalSubmit() && interaction.customId.startsWith('registerModal_')) {
        try {
            const id = interaction.customId.split('registerModal_')[1];
            if (!id || id !== interaction.user.id) return;
            let invalidName = false;
            const ign = interaction.fields.getTextInputValue('registerInput_' + id);
            /* const invalidChars = ['*', '/', '\\', '_', '`', '<', '>', ':', '@'];
            Object.values(ign).forEach(char => {
                if (invalidChars.includes(char)) invalidName = true;
            }); */
            if (allowRegex.test(ign)) invalidName = true;
            if (invalidName) return await interaction.reply({ content: `:no_entry_sign: **Your name contains invalid characters! Please click the button again and re-submit the modal with a different name**`, flags: 64 });
            if (names[ign.toLowerCase().replaceAll(' ', '-')]) return await interaction.reply({content: `:no_entry_sign: **This name is already taken! Please click the button again and re-submit the modal with a different name**`, flags: 64});
            db[interaction.user.id] = register(ign, Object.keys(db).length);
            names[ign.toLowerCase().replaceAll(' ', '-')] = { id: id, display: ign };
            await interaction.deferUpdate();
            if (interaction.isFromMessage() && interaction.message) {
                await interaction.message.delete();
                if(!inGame.has(interaction.channel.id)) return interaction.channel.send({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:white_check_mark: Successfully registered!`)
                            .setDescription(`
# Welcome to :european_castle: **Castle Fights**, **${ign}**!
> :book: **Guide:** Read the guide on how to play the game using the \`?guide\` command and **__make sure to read the \`?rules\`__!**!
> :bust_in_silhouette: **Profile:** View your profile and profiles of others using the \`?profile\` command!
> :earth_africa: **Join a game:** Join a game by looking at the public server list (\`?servers\`) and by typing \`?join <code>\` *(altertively enter a code sent to you by a friend or server member for a private game)*
> :crown: **Host a game:** Alternatively you can host your own game by typing \`?host\` and tweaking the match settings yourself
-# :european_castle: **Castle Fights** uses a global server list system instead of a simple duel command for you to be able to play against server members of other servers
> :gear: **Settings:** Change your settings by typing \`?settings\`
> :shopping_cart: **Shop:** After earning rewards, spend your coins in the \`?shop\`
# Enjoy your stay and have fun playing! :D :tada:
                            `)
                            .setColor('Green')
                            .setFooter({ text: `?register | User ${ign} created account at ${new Date().toLocaleDateString()} ${new Date().toLocaleTimeString()} (#${Object.keys(db).length})` })
                    ]
});
            }
        } catch (error) {
            console.error(`Failed to process register modal (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isModalSubmit() && interaction.customId.startsWith('requestModal_')) {
        try {
            const parts = interaction.customId.split('_');
            const category = parts[1];
            const user = parts[2];
            const text = interaction.fields.getTextInputValue('requestText_' + user);
            db[user].requestTs = Date.now() + (1000 * 60 * 60 * 24);
            let ping = `<@&${process.env.ROLE_MOD}>`;
            if (devPing.includes(category)) ping = `<@&${process.env.ROLE_DEV}>`;
            cl.channels.cache.get(process.env.REQ_CHANNEL).send({
                content: `${ping}`, embeds: [
                    new EmbedBuilder()
                        .setTitle(`:incoming_envelope: New Request! (\`${requestCategory[category]}\`)`)
                        .setDescription(`
**Author:** ${skins[db[user].skin]} ${db[user].display} (\`@${db[user].name}\`) (<@${user}>)
**Category:** ${requestCategory[category]}
**Text:**
\`\`\`
${text}
\`\`\`
`)
                        .setColor(devPing.includes(category) ? embedColors.minty : 'Blue')
                        .setFooter({ text: `User @${db[user].name} has made a ${category} request` })
                ]
            });
            if (interaction.isFromMessage() && interaction.message) {
                await interaction.reply({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(':white_check_mark: Request sent!')
                            .setDescription(`You have successfully sent a **${requestCategory[category]} request**! Please check your :inbox_tray: \`?inbox\` for a response!`)
                            .setColor('Green')
                            .setFooter({text: `Successfully sent ${category} request!`})
                    ], flags: 64
                });
                return await interaction.message.delete();
            }
        } catch (error) {
            console.error(`Failed to process request modal (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isModalSubmit() && interaction.customId.startsWith('banModal_')) {
        try {
            const parts = interaction.customId.split('_');
            const user = parts[1];
            const banUser = parts[2];
            const reason = interaction.fields.getTextInputValue('banReason_' + user);
            inboxSend(db[banUser], `
### You have been banned! ###
You have been banned from Castle Fights for the reason: "${reason}"
What this means for you:
* You are not able to host or join any games
* You cannot interact with any community and account-related commands in Castle Fights
* Your profile's stats are for the most part truncated
* You are able to use ?request to appeal your ban
            `, 'system');
            db[banUser].accountType = -2;
            db[banUser].disableReason = reason;
            db[banUser].badges.mod = 0;
            db[banUser].badges.verified = 0;
            if (interaction.isFromMessage() && interaction.message) {
                await interaction.deferUpdate();
                await interaction.message.delete();
                return interaction.channel.send({
                    embeds: [
                        new EmbedBuilder()
                            .setTitle(`:hammer: Banned user \`@${db[banUser].name}\` for \`${reason}\``)
                            .setColor('Green')
                    ]
                });
            }
        } catch (error) {
            console.error(`Failed to process ban modal (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
    if (interaction.isModalSubmit() && interaction.customId.startsWith('sendModal_')) {
        try {
            const parts = interaction.customId.split('_');
            const sendUser = parts[1];
            const user = parts[2];
            const text = interaction.fields.getTextInputValue('sendText_' + user);
            inboxSend(db[sendUser], text, db[user].name);
            return await interaction.reply({
                embeds: [
                    new EmbedBuilder()
                        .setTitle(':white_check_mark: Sent Message!')
                        .setDescription(`
You have sent the following message to ${icons['lvl' + db[sendUser].levelIcon]} | ${skins[db[sendUser].skin]} **${db[sendUser].display}**:
\`\`\`
${text}
\`\`\`
`)
                        .setColor('Green')
                        .setFooter({text: `?send | Sent message! :D`})
                ], flags: 64
            });
        } catch (error) {
            console.error(`Failed to process send modal (${interaction.customId}) interaction: ${error}`);
            queues.errors.push(errorEmbed(interaction.user, interaction.channel, interaction.customId, 'interaction', error));
        }
    }
});


cl.login(process.env.TOKEN);
module.exports = { servers };