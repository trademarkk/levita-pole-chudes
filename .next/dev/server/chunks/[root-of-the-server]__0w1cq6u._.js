module.exports = [
"[externals]/next/dist/compiled/next-server/app-route-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-route-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-route-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/@opentelemetry/api [external] (next/dist/compiled/@opentelemetry/api, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/@opentelemetry/api", () => require("next/dist/compiled/@opentelemetry/api"));

module.exports = mod;
}),
"[externals]/next/dist/compiled/next-server/app-page-turbo.runtime.dev.js [external] (next/dist/compiled/next-server/app-page-turbo.runtime.dev.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js", () => require("next/dist/compiled/next-server/app-page-turbo.runtime.dev.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-unit-async-storage.external.js [external] (next/dist/server/app-render/work-unit-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-unit-async-storage.external.js", () => require("next/dist/server/app-render/work-unit-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/server/app-render/work-async-storage.external.js [external] (next/dist/server/app-render/work-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/work-async-storage.external.js", () => require("next/dist/server/app-render/work-async-storage.external.js"));

module.exports = mod;
}),
"[externals]/next/dist/shared/lib/no-fallback-error.external.js [external] (next/dist/shared/lib/no-fallback-error.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/shared/lib/no-fallback-error.external.js", () => require("next/dist/shared/lib/no-fallback-error.external.js"));

module.exports = mod;
}),
"[project]/src/lib/prisma.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "prisma",
    ()=>prisma
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__ = __turbopack_context__.i("[externals]/@prisma/client [external] (@prisma/client, cjs, [project]/node_modules/@prisma/client)");
;
const globalForPrisma = globalThis;
const prisma = globalForPrisma.prisma ?? new __TURBOPACK__imported__module__$5b$externals$5d2f40$prisma$2f$client__$5b$external$5d$__$2840$prisma$2f$client$2c$__cjs$2c$__$5b$project$5d2f$node_modules$2f40$prisma$2f$client$29$__["PrismaClient"]();
if ("TURBOPACK compile-time truthy", 1) {
    globalForPrisma.prisma = prisma;
}
}),
"[externals]/crypto [external] (crypto, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("crypto", () => require("crypto"));

module.exports = mod;
}),
"[project]/src/lib/security.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "createRoomCode",
    ()=>createRoomCode,
    "hashPassword",
    ()=>hashPassword,
    "verifyPassword",
    ()=>verifyPassword
]);
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
;
function hashPassword(password, salt = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["randomBytes"])(16).toString("hex")) {
    const hash = (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["createHash"])("sha256").update(`${salt}:${password}`).digest("hex");
    return {
        salt,
        hash
    };
}
function verifyPassword(password, salt, expectedHash) {
    const { hash } = hashPassword(password, salt);
    const left = Buffer.from(hash, "hex");
    const right = Buffer.from(expectedHash, "hex");
    return left.length === right.length && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["timingSafeEqual"])(left, right);
}
function createRoomCode() {
    return String(Math.floor(100000 + Math.random() * 900000));
}
}),
"[project]/src/lib/game.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "addFuturePhrase",
    ()=>addFuturePhrase,
    "addSpinRights",
    ()=>addSpinRights,
    "claimReward",
    ()=>claimReward,
    "createPlayer",
    ()=>createPlayer,
    "createRoom",
    ()=>createRoom,
    "decreasePlayerPoints",
    ()=>decreasePlayerPoints,
    "deleteReward",
    ()=>deleteReward,
    "getRoomSnapshot",
    ()=>getRoomSnapshot,
    "guessPhrase",
    ()=>guessPhrase,
    "joinRoom",
    ()=>joinRoom,
    "loginManager",
    ()=>loginManager,
    "markRewardClaimIssued",
    ()=>markRewardClaimIssued,
    "openLetter",
    ()=>openLetter,
    "registerSale",
    ()=>registerSale,
    "setActivePhrase",
    ()=>setActivePhrase,
    "setRewardLimit",
    ()=>setRewardLimit,
    "spinWheel",
    ()=>spinWheel,
    "startNewSeason",
    ()=>startNewSeason,
    "startSupergame",
    ()=>startSupergame,
    "upsertReward",
    ()=>upsertReward,
    "voteSupergame",
    ()=>voteSupergame
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$security$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/security.ts [app-route] (ecmascript)");
;
;
const PHRASE_HOURS = 168;
const SUPERGAME_HOURS = 72;
const BASE_SPIN_BONUS = 20;
const DEFAULT_REWARDS = [
    {
        label: "300 ₽ на телефон",
        description: "Пополнение баланса мобильного",
        pointsCost: 100,
        rubleValue: 300
    },
    {
        label: "500 ₽ на Wildberries",
        description: "Сертификат маркетплейса",
        pointsCost: 150,
        rubleValue: 500
    },
    {
        label: "Сертификат 1000 ₽ на маникюр",
        description: "Подарочный сертификат в салон",
        pointsCost: 300,
        rubleValue: 1000
    },
    {
        label: "Сертификат 1000 ₽ на массаж",
        description: "Расслабляющий сеанс в студии",
        pointsCost: 350,
        rubleValue: 1000
    }
];
const DEFAULT_SECTORS = [
    {
        label: "50",
        kind: "POINTS",
        points: 50
    },
    {
        label: "x2",
        kind: "MULTIPLIER"
    },
    {
        label: "10",
        kind: "POINTS",
        points: 10
    },
    {
        label: "+1 буква",
        kind: "OPEN_LETTER"
    },
    {
        label: "40",
        kind: "POINTS",
        points: 40
    },
    {
        label: "Пусто",
        kind: "EMPTY"
    },
    {
        label: "20",
        kind: "POINTS",
        points: 20
    },
    {
        label: "30",
        kind: "POINTS",
        points: 30
    }
];
async function createRoom(input) {
    const { salt, hash } = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$security$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["hashPassword"])(input.password);
    let code = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$security$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createRoomCode"])();
    while(await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].room.findUnique({
        where: {
            code
        }
    })){
        code = (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$security$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createRoomCode"])();
    }
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const room = await tx.room.create({
            data: {
                code,
                title: input.title || "Поле Чудес",
                passwordHash: hash,
                passwordSalt: salt,
                rewardLimitRub: 2000
            }
        });
        const manager = await tx.user.create({
            data: {
                name: input.managerName || "Руководитель"
            }
        });
        const membership = await tx.roomMembership.create({
            data: {
                roomId: room.id,
                userId: manager.id,
                role: "MANAGER"
            }
        });
        const season = await tx.season.create({
            data: {
                roomId: room.id,
                title: "Весенний сезон 2026",
                status: "ACTIVE",
                startDate: new Date()
            }
        });
        await tx.phrase.create({
            data: {
                roomId: room.id,
                seasonId: season.id,
                question: "Как называется сценическое искусство, где история рассказывается танцем?",
                text: "БАЛЕТ ЭТО ИСКУССТВО",
                status: "ACTIVE",
                expiresAt: addHours(new Date(), PHRASE_HOURS)
            }
        });
        await tx.phrase.create({
            data: {
                roomId: room.id,
                seasonId: season.id,
                question: "Финальная установка сезона",
                text: "ТАНЦУЙ КАК БУДТО НИКТО НЕ СМОТРИТ",
                status: "SUPERGAME"
            }
        });
        await tx.reward.createMany({
            data: DEFAULT_REWARDS.map((reward)=>({
                    ...reward,
                    roomId: room.id
                }))
        });
        await tx.wheelSector.createMany({
            data: DEFAULT_SECTORS.map((sector, position)=>({
                    ...sector,
                    roomId: room.id,
                    position
                }))
        });
        await tx.gameEvent.create({
            data: {
                roomId: room.id,
                membershipId: membership.id,
                type: "ROOM_CREATED",
                message: `Комната ${room.code} создана`
            }
        });
        return {
            room,
            membership
        };
    });
}
async function loginManager(input) {
    const room = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].room.findUnique({
        where: {
            code: input.code.trim()
        }
    });
    if (!room || !(0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$security$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["verifyPassword"])(input.password, room.passwordSalt, room.passwordHash)) {
        throw new Error("INVALID_ROOM");
    }
    const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.findFirst({
        where: {
            roomId: room.id,
            role: "MANAGER"
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    if (!membership) throw new Error("MANAGER_NOT_FOUND");
    return {
        room,
        membership
    };
}
async function joinRoom(input) {
    const room = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].room.findUnique({
        where: {
            code: input.code.trim()
        }
    });
    if (!room) throw new Error("INVALID_ROOM");
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const name = normalizeName(input.playerName || "Игрок");
        const existingPlayers = await tx.roomMembership.findMany({
            where: {
                roomId: room.id,
                role: "PLAYER"
            },
            include: {
                user: true
            }
        });
        const existing = existingPlayers.find((player)=>player.user.name.toLowerCase() === name.toLowerCase());
        if (existing) return {
            room,
            membership: existing
        };
        const user = await tx.user.create({
            data: {
                name
            }
        });
        const membership = await tx.roomMembership.create({
            data: {
                roomId: room.id,
                userId: user.id,
                role: "PLAYER"
            }
        });
        await tx.gameEvent.create({
            data: {
                roomId: room.id,
                membershipId: membership.id,
                type: "PLAYER_JOINED",
                message: `${user.name} присоединился к игре`
            }
        });
        return {
            room,
            membership
        };
    });
}
async function createPlayer(manager, playerName) {
    assertManager(manager);
    const name = normalizeName(playerName);
    if (!name) throw new Error("INVALID_PLAYER_NAME");
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const existingPlayers = await tx.roomMembership.findMany({
            where: {
                roomId: manager.roomId,
                role: "PLAYER"
            },
            include: {
                user: true
            }
        });
        const existing = existingPlayers.find((player)=>player.user.name.toLowerCase() === name.toLowerCase());
        if (existing) return existing;
        const user = await tx.user.create({
            data: {
                name
            }
        });
        const membership = await tx.roomMembership.create({
            data: {
                roomId: manager.roomId,
                userId: user.id,
                role: "PLAYER"
            }
        });
        await tx.gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: membership.id,
                type: "PLAYER_JOINED",
                message: `${user.name} добавлен руководителем`
            }
        });
        return membership;
    });
}
async function getRoomSnapshot(membershipId) {
    const membership = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.findUnique({
        where: {
            id: membershipId
        },
        include: {
            user: true,
            room: true
        }
    });
    if (!membership) return null;
    const season = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.findFirst({
        where: {
            roomId: membership.roomId,
            status: "ACTIVE"
        },
        orderBy: {
            createdAt: "desc"
        }
    });
    const checkedSeason = await finalizeExpiredSupergame(season);
    const [phrasesForBoard, futurePhraseRows, memberships, rewards, events, sectors, claims, roomClaims, letterCounts, spinCounts] = await Promise.all([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].phrase.findMany({
            where: {
                roomId: membership.roomId,
                status: checkedSeason?.supergameActive ? {
                    in: [
                        "ACTIVE",
                        "SUPERGAME"
                    ]
                } : "ACTIVE"
            },
            include: {
                letters: {
                    select: {
                        letter: true
                    }
                }
            },
            orderBy: {
                createdAt: "asc"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].phrase.findMany({
            where: {
                roomId: membership.roomId,
                status: "FUTURE"
            },
            select: {
                id: true,
                question: true,
                text: true
            },
            orderBy: {
                createdAt: "asc"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.findMany({
            where: {
                roomId: membership.roomId,
                role: "PLAYER"
            },
            include: {
                user: true
            },
            orderBy: [
                {
                    points: "desc"
                },
                {
                    createdAt: "asc"
                }
            ]
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].reward.findMany({
            where: {
                roomId: membership.roomId,
                available: true
            },
            orderBy: {
                createdAt: "asc"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.findMany({
            where: {
                roomId: membership.roomId
            },
            include: {
                membership: {
                    include: {
                        user: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            },
            take: 12
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wheelSector.findMany({
            where: {
                roomId: membership.roomId,
                active: true
            },
            orderBy: {
                position: "asc"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].rewardClaim.findMany({
            where: {
                roomId: membership.roomId,
                membershipId: membership.id
            },
            include: {
                reward: true
            },
            orderBy: {
                createdAt: "desc"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].rewardClaim.findMany({
            where: {
                roomId: membership.roomId
            },
            include: {
                reward: true,
                membership: {
                    include: {
                        user: true
                    }
                }
            },
            orderBy: {
                createdAt: "desc"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].letterOpen.groupBy({
            by: [
                "membershipId"
            ],
            where: {
                roomId: membership.roomId
            },
            _count: {
                _all: true
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].spinRight.groupBy({
            by: [
                "membershipId"
            ],
            where: {
                roomId: membership.roomId,
                usedAt: null
            },
            _count: {
                _all: true
            }
        })
    ]);
    const activePhrase = getPhraseByStatus(phrasesForBoard, "ACTIVE");
    const supergamePhrase = getPhraseByStatus(phrasesForBoard, "SUPERGAME");
    const currentPhrase = checkedSeason?.supergameActive && supergamePhrase ? supergamePhrase : activePhrase;
    const openedLettersByPlayer = new Map(letterCounts.map((item)=>[
            item.membershipId,
            item._count._all
        ]));
    const availableSpinsByPlayer = new Map(spinCounts.map((item)=>[
            item.membershipId,
            item._count._all
        ]));
    return {
        session: {
            membershipId: membership.id,
            role: membership.role,
            name: membership.user.name,
            points: membership.points,
            totalRewardRub: membership.totalRewardRub,
            availableSpins: availableSpinsByPlayer.get(membership.id) ?? 0
        },
        room: {
            id: membership.room.id,
            code: membership.room.code,
            title: membership.room.title,
            rewardLimitRub: membership.room.rewardLimitRub
        },
        season: checkedSeason ? {
            id: checkedSeason.id,
            title: checkedSeason.title,
            status: checkedSeason.status,
            startDate: checkedSeason.startDate?.toISOString() ?? null,
            endDate: checkedSeason.endDate?.toISOString() ?? null,
            supergameActive: checkedSeason.supergameActive,
            supergameVoting: checkedSeason.supergameVoting,
            supergameStartedAt: checkedSeason.supergameStartedAt?.toISOString() ?? null,
            supergameEndsAt: checkedSeason.supergameEndsAt?.toISOString() ?? null
        } : null,
        phrase: currentPhrase ? {
            id: currentPhrase.id,
            question: currentPhrase.question || currentPhrase.text,
            text: currentPhrase.text,
            status: currentPhrase.status,
            revealedLetters: currentPhrase.letters.map((letter)=>letter.letter)
        } : null,
        futurePhrases: futurePhraseRows.map((phrase)=>({
                id: phrase.id,
                question: phrase.question || phrase.text,
                text: phrase.text
            })),
        players: memberships.map((player, index)=>({
                id: player.id,
                name: player.user.name,
                rank: index + 1,
                points: player.points,
                sales: player.salesCount,
                salesAmount: player.salesAmount,
                openedLetters: openedLettersByPlayer.get(player.id) ?? 0,
                successfulGuesses: player.successfulGuesses,
                availableSpins: availableSpinsByPlayer.get(player.id) ?? 0,
                totalRewardRub: player.totalRewardRub,
                supergameVote: player.supergameVote,
                rewardMultiplier: player.rewardMultiplier
            })),
        rewards: rewards.map((reward)=>({
                id: reward.id,
                label: reward.label,
                description: reward.description,
                pointsCost: reward.pointsCost,
                rubleValue: reward.rubleValue,
                available: reward.available
            })),
        events: events.map((event)=>({
                id: event.id,
                player: event.membership?.user.name ?? "Поле Чудес",
                action: event.message,
                points: event.points ?? undefined,
                spinCount: event.spinCount ?? undefined,
                timestamp: formatRelative(event.createdAt),
                type: mapEventType(event.type)
            })),
        sectors: sectors.map((sector)=>({
                id: sector.id,
                label: sector.label,
                kind: sector.kind,
                points: sector.points
            })),
        claims: claims.map((claim)=>({
                id: claim.id,
                rewardId: claim.rewardId,
                label: claim.reward.label,
                description: claim.reward.description,
                pointsCost: claim.pointsCost,
                rubleValue: claim.rubleValue,
                createdAt: claim.createdAt.toISOString(),
                issuedAt: claim.issuedAt?.toISOString() ?? null
            })),
        selectedRewardClaims: roomClaims.sort((left, right)=>{
            if (!left.issuedAt && right.issuedAt) return -1;
            if (left.issuedAt && !right.issuedAt) return 1;
            return right.createdAt.getTime() - left.createdAt.getTime();
        }).map((claim)=>({
                id: claim.id,
                playerName: claim.membership.user.name,
                rewardId: claim.rewardId,
                label: claim.reward.label,
                description: claim.reward.description,
                pointsCost: claim.pointsCost,
                rubleValue: claim.rubleValue,
                createdAt: claim.createdAt.toISOString(),
                issuedAt: claim.issuedAt?.toISOString() ?? null
            })),
        rewardsUnlocked: true,
        phraseDeadline: currentPhrase?.expiresAt?.toISOString() ?? null
    };
}
async function addSpinRights(manager, playerMembershipId, count) {
    assertManager(manager);
    const player = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.findFirst({
        where: {
            id: playerMembershipId,
            roomId: manager.roomId,
            role: "PLAYER"
        },
        include: {
            user: true
        }
    });
    if (!player) throw new Error("PLAYER_NOT_FOUND");
    const safeCount = Math.max(1, Math.min(20, count));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].spinRight.createMany({
            data: Array.from({
                length: safeCount
            }, ()=>({
                    roomId: manager.roomId,
                    membershipId: player.id,
                    source: "manager"
                }))
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: player.id,
                type: "SPINS_ADDED",
                message: `${player.user.name}: добавлено прокруток`,
                spinCount: safeCount
            }
        })
    ]);
}
async function registerSale(manager, playerMembershipId, amount) {
    assertManager(manager);
    const player = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.findFirst({
        where: {
            id: playerMembershipId,
            roomId: manager.roomId,
            role: "PLAYER"
        },
        include: {
            user: true
        }
    });
    if (!player) throw new Error("PLAYER_NOT_FOUND");
    const safeAmount = Math.max(0, Math.floor(amount || 0));
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sale.create({
            data: {
                roomId: manager.roomId,
                membershipId: player.id,
                amount: safeAmount,
                spinCount: 1
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.update({
            where: {
                id: player.id
            },
            data: {
                salesCount: {
                    increment: 1
                },
                salesAmount: {
                    increment: safeAmount
                }
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].spinRight.create({
            data: {
                roomId: manager.roomId,
                membershipId: player.id,
                source: "sale"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: player.id,
                type: "SALE",
                message: `${player.user.name}: продажа на ${safeAmount.toLocaleString("ru-RU")} ₽, +1 прокрутка`,
                spinCount: 1
            }
        })
    ]);
}
async function decreasePlayerPoints(manager, playerMembershipId, points) {
    assertManager(manager);
    const player = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.findFirst({
        where: {
            id: playerMembershipId,
            roomId: manager.roomId,
            role: "PLAYER"
        },
        include: {
            user: true
        }
    });
    if (!player) throw new Error("PLAYER_NOT_FOUND");
    const safePoints = Math.max(1, Math.floor(points || 0));
    const nextPoints = Math.max(0, player.points - safePoints);
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.update({
            where: {
                id: player.id
            },
            data: {
                points: nextPoints
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: player.id,
                type: "PHRASE",
                message: `${player.user.name}: руководитель снял ${Math.min(player.points, safePoints)} очков`
            }
        })
    ]);
}
async function setActivePhrase(manager, input) {
    assertManager(manager);
    const season = await getOrCreateActiveSeason(manager.roomId);
    const question = normalizeQuestion(input.question || input.answer);
    const answer = normalizePhrase(input.answer);
    if (!answer) throw new Error("INVALID_PHRASE");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].phrase.updateMany({
            where: {
                roomId: manager.roomId,
                status: "ACTIVE"
            },
            data: {
                status: "SOLVED"
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].phrase.create({
            data: {
                roomId: manager.roomId,
                seasonId: season.id,
                question,
                text: answer,
                status: "ACTIVE",
                expiresAt: addHours(new Date(), PHRASE_HOURS)
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: manager.id,
                type: "PHRASE",
                message: "Руководитель обновил загадку недели"
            }
        })
    ]);
}
async function addFuturePhrase(manager, input) {
    assertManager(manager);
    const season = await getOrCreateActiveSeason(manager.roomId);
    const question = normalizeQuestion(input.question || input.answer);
    const answer = normalizePhrase(input.answer);
    if (!answer) throw new Error("INVALID_PHRASE");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].phrase.create({
        data: {
            roomId: manager.roomId,
            seasonId: season.id,
            question,
            text: answer,
            status: "FUTURE"
        }
    });
}
async function startNewSeason(manager, title) {
    assertManager(manager);
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.updateMany({
            where: {
                roomId: manager.roomId,
                status: "ACTIVE"
            },
            data: {
                status: "FINISHED",
                endDate: new Date(),
                supergameActive: false,
                supergameVoting: false
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.updateMany({
            where: {
                roomId: manager.roomId,
                role: "PLAYER"
            },
            data: {
                points: 0,
                salesCount: 0,
                salesAmount: 0,
                successfulGuesses: 0,
                supergameVote: "PENDING",
                rewardMultiplier: 1
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].letterOpen.deleteMany({
            where: {
                roomId: manager.roomId
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].spinRight.deleteMany({
            where: {
                roomId: manager.roomId
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].sale.deleteMany({
            where: {
                roomId: manager.roomId
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.create({
            data: {
                roomId: manager.roomId,
                title: title || "Новый сезон",
                status: "ACTIVE",
                startDate: new Date()
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: manager.id,
                type: "SEASON",
                message: `Начат сезон: ${title || "Новый сезон"}. Очки, продажи, буквы и прокрутки игроков обнулены`
            }
        })
    ]);
}
async function startSupergame(manager, input) {
    assertManager(manager);
    const season = await getOrCreateActiveSeason(manager.roomId);
    const question = normalizeQuestion(input.question || "Финальная загадка сезона");
    const answer = normalizePhrase(input.answer || "ФИНАЛЬНАЯ ЗАГАДКА СЕЗОНА");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        await tx.season.update({
            where: {
                id: season.id
            },
            data: {
                supergameActive: false,
                supergameVoting: true,
                supergameStartedAt: null,
                supergameEndsAt: null
            }
        });
        await tx.roomMembership.updateMany({
            where: {
                roomId: manager.roomId,
                role: "PLAYER"
            },
            data: {
                supergameVote: "PENDING",
                rewardMultiplier: 1
            }
        });
        const existing = await tx.phrase.findFirst({
            where: {
                roomId: manager.roomId,
                status: "SUPERGAME"
            }
        });
        if (existing) {
            await tx.phrase.update({
                where: {
                    id: existing.id
                },
                data: {
                    question,
                    text: answer,
                    expiresAt: addHours(new Date(), SUPERGAME_HOURS)
                }
            });
        } else {
            await tx.phrase.create({
                data: {
                    roomId: manager.roomId,
                    seasonId: season.id,
                    question,
                    text: answer,
                    status: "SUPERGAME",
                    expiresAt: addHours(new Date(), SUPERGAME_HOURS)
                }
            });
        }
        await tx.gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: manager.id,
                type: "SUPERGAME",
                message: "Открыто голосование за суперигру"
            }
        });
    });
}
async function setRewardLimit(manager, rewardLimitRub) {
    assertManager(manager);
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].room.update({
        where: {
            id: manager.roomId
        },
        data: {
            rewardLimitRub: Math.max(0, Math.min(100000, Math.floor(rewardLimitRub || 0)))
        }
    });
}
async function upsertReward(manager, input) {
    assertManager(manager);
    if (input.id) {
        const reward = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].reward.findFirst({
            where: {
                id: input.id,
                roomId: manager.roomId
            }
        });
        if (!reward) throw new Error("REWARD_NOT_FOUND");
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].reward.update({
            where: {
                id: reward.id
            },
            data: {
                label: input.label,
                description: input.description,
                pointsCost: Math.max(0, Math.floor(input.pointsCost || 0)),
                rubleValue: Math.max(0, Math.floor(input.rubleValue || 0)),
                available: input.available
            }
        });
    } else {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].reward.create({
            data: {
                roomId: manager.roomId,
                label: input.label,
                description: input.description,
                pointsCost: Math.max(0, Math.floor(input.pointsCost || 0)),
                rubleValue: Math.max(0, Math.floor(input.rubleValue || 0)),
                available: input.available
            }
        });
    }
}
async function deleteReward(manager, rewardId) {
    assertManager(manager);
    const reward = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].reward.findFirst({
        where: {
            id: rewardId,
            roomId: manager.roomId
        }
    });
    if (!reward) throw new Error("REWARD_NOT_FOUND");
    const claims = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].rewardClaim.count({
        where: {
            roomId: manager.roomId,
            rewardId
        }
    });
    if (claims > 0) {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].reward.update({
            where: {
                id: rewardId
            },
            data: {
                available: false
            }
        });
    } else {
        await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].reward.delete({
            where: {
                id: rewardId
            }
        });
    }
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.create({
        data: {
            roomId: manager.roomId,
            membershipId: manager.id,
            type: "REWARD",
            message: `Приз удален: ${reward.label}`
        }
    });
}
async function markRewardClaimIssued(manager, claimId) {
    assertManager(manager);
    const claim = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].rewardClaim.findFirst({
        where: {
            id: claimId,
            roomId: manager.roomId
        },
        include: {
            reward: true,
            membership: {
                include: {
                    user: true
                }
            }
        }
    });
    if (!claim) throw new Error("CLAIM_NOT_FOUND");
    if (claim.issuedAt) return;
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction([
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].rewardClaim.update({
            where: {
                id: claim.id
            },
            data: {
                issuedAt: new Date()
            }
        }),
        __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].gameEvent.create({
            data: {
                roomId: manager.roomId,
                membershipId: claim.membershipId,
                type: "REWARD",
                message: `${claim.membership.user.name}: приз выдан — ${claim.reward.label}`
            }
        })
    ]);
}
async function spinWheel(membership) {
    if (membership.role !== "PLAYER") throw new Error("FORBIDDEN");
    const activeSeason = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.findFirst({
        where: {
            roomId: membership.roomId,
            status: "ACTIVE"
        }
    });
    if (activeSeason && membership.supergameVote === "DECLINED") throw new Error("SUPERGAME_DECLINED");
    const spinRight = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].spinRight.findFirst({
        where: {
            roomId: membership.roomId,
            membershipId: membership.id,
            usedAt: null
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    if (!spinRight) throw new Error("NO_SPINS");
    const sectors = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].wheelSector.findMany({
        where: {
            roomId: membership.roomId,
            active: true
        },
        orderBy: {
            position: "asc"
        }
    });
    const sector = sectors[Math.floor(Math.random() * sectors.length)];
    if (!sector) throw new Error("NO_SECTORS");
    const spinScore = getSpinScore(sector.kind, sector.points);
    const outcome = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const claimed = await tx.spinRight.updateMany({
            where: {
                id: spinRight.id,
                roomId: membership.roomId,
                membershipId: membership.id,
                usedAt: null
            },
            data: {
                usedAt: new Date()
            }
        });
        if (claimed.count !== 1) throw new Error("NO_SPINS");
        const created = await tx.spin.create({
            data: {
                roomId: membership.roomId,
                membershipId: membership.id,
                sectorId: sector.id,
                sectorLabel: sector.label,
                pointsValue: spinScore,
                resolvedAt: sector.kind === "EMPTY" || sector.kind === "OPEN_LETTER" ? new Date() : null
            }
        });
        let openedLetter = null;
        let completed = false;
        if (sector.kind === "EMPTY") {
            await tx.roomMembership.update({
                where: {
                    id: membership.id
                },
                data: {
                    points: {
                        increment: spinScore
                    }
                }
            });
        }
        if (sector.kind === "OPEN_LETTER") {
            await tx.spinRight.create({
                data: {
                    roomId: membership.roomId,
                    membershipId: membership.id,
                    source: "open-letter"
                }
            });
            const season = await tx.season.findFirst({
                where: {
                    roomId: membership.roomId,
                    status: "ACTIVE"
                }
            });
            const phrase = await tx.phrase.findFirst({
                where: {
                    roomId: membership.roomId,
                    status: season?.supergameActive ? "SUPERGAME" : "ACTIVE"
                },
                include: {
                    letters: true
                }
            });
            if (phrase) {
                const already = new Set(phrase.letters.map((item)=>item.letter));
                const candidates = getUniqueLetters(phrase.text).filter((letter)=>!already.has(letter));
                openedLetter = candidates[0] ?? null;
                if (openedLetter) {
                    await tx.letterOpen.create({
                        data: {
                            roomId: membership.roomId,
                            phraseId: phrase.id,
                            membershipId: membership.id,
                            spinId: created.id,
                            letter: openedLetter,
                            pointsAwarded: 0
                        }
                    });
                    completed = await isPhraseCompleteTx(tx, phrase.id, phrase.text);
                    if (completed) {
                        await tx.roomMembership.update({
                            where: {
                                id: membership.id
                            },
                            data: {
                                points: {
                                    increment: 50
                                },
                                successfulGuesses: {
                                    increment: 1
                                }
                            }
                        });
                        await tx.gameEvent.create({
                            data: {
                                roomId: membership.roomId,
                                membershipId: membership.id,
                                type: "PHRASE",
                                message: "Загадка полностью открыта. Бонус 50 очков",
                                points: 50
                            }
                        });
                        if (season?.supergameActive) {
                            await applySupergameSuccessTx(tx, membership.roomId);
                            if (season) {
                                await tx.season.update({
                                    where: {
                                        id: season.id
                                    },
                                    data: {
                                        status: "FINISHED",
                                        endDate: new Date(),
                                        supergameActive: false,
                                        supergameVoting: false
                                    }
                                });
                            }
                        } else {
                            await advancePhraseTx(tx, membership.roomId, phrase.id);
                        }
                    }
                }
            }
        }
        await tx.gameEvent.create({
            data: {
                roomId: membership.roomId,
                membershipId: membership.id,
                type: "SPIN",
                message: sector.kind === "EMPTY" ? `Барабан остановился на секторе «${sector.label}». Базовые 20 очков начислены` : sector.kind === "OPEN_LETTER" ? `Барабан остановился на секторе «${sector.label}». Игрок получает еще одну прокрутку` : `Барабан остановился на секторе «${sector.label}»`,
                points: sector.kind === "EMPTY" ? spinScore : undefined,
                spinCount: sector.kind === "OPEN_LETTER" ? 1 : undefined
            }
        });
        return {
            spin: created,
            openedLetter,
            completed
        };
    });
    return {
        spinId: outcome.spin.id,
        sector: sector.label,
        kind: sector.kind,
        points: sector.points,
        score: spinScore,
        baseBonus: getBaseBonus(sector.kind),
        sectorPoints: sector.points ?? 0,
        multiplier: sector.kind === "MULTIPLIER" ? 2 : 1,
        position: sector.position,
        openedLetter: outcome.openedLetter,
        completed: outcome.completed
    };
}
async function guessPhrase(membership, input) {
    if (membership.role !== "PLAYER") throw new Error("FORBIDDEN");
    const spin = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].spin.findFirst({
        where: {
            id: input.spinId,
            roomId: membership.roomId,
            membershipId: membership.id,
            resolvedAt: null
        },
        include: {
            sector: true,
            membership: {
                include: {
                    user: true
                }
            }
        }
    });
    if (!spin) throw new Error("SPIN_NOT_FOUND");
    if (spin.sector.kind === "EMPTY" || spin.sector.kind === "OPEN_LETTER") throw new Error("SECTOR_DOES_NOT_GUESS");
    const season = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.findFirst({
        where: {
            roomId: membership.roomId,
            status: "ACTIVE"
        }
    });
    if (season?.supergameActive && membership.supergameVote !== "ACCEPTED") throw new Error("SUPERGAME_ONLY_ACCEPTED");
    const phrase = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].phrase.findFirst({
        where: {
            roomId: membership.roomId,
            status: season?.supergameActive ? "SUPERGAME" : "ACTIVE"
        }
    });
    if (!phrase) throw new Error("NO_PHRASE");
    const correct = normalizePhrase(input.answer) === normalizePhrase(phrase.text);
    const spinScore = getSpinScore(spin.sector.kind, spin.sector.points);
    const pointsAwarded = correct ? spinScore * 2 : 0;
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const resolved = await tx.spin.updateMany({
            where: {
                id: spin.id,
                roomId: membership.roomId,
                membershipId: membership.id,
                resolvedAt: null
            },
            data: {
                resolvedAt: new Date()
            }
        });
        if (resolved.count !== 1) throw new Error("SPIN_ALREADY_RESOLVED");
        if (correct) {
            await openAllPhraseLettersTx(tx, membership.roomId, phrase.id, phrase.text, membership.id, spin.id);
            await tx.roomMembership.update({
                where: {
                    id: membership.id
                },
                data: {
                    points: {
                        increment: pointsAwarded
                    },
                    successfulGuesses: {
                        increment: 1
                    }
                }
            });
            if (season?.supergameActive) {
                await applySupergameSuccessTx(tx, membership.roomId);
                await tx.season.update({
                    where: {
                        id: season.id
                    },
                    data: {
                        status: "FINISHED",
                        endDate: new Date(),
                        supergameActive: false,
                        supergameVoting: false
                    }
                });
            } else {
                await advancePhraseTx(tx, membership.roomId, phrase.id);
            }
        }
        await tx.gameEvent.create({
            data: {
                roomId: membership.roomId,
                membershipId: membership.id,
                type: "PHRASE",
                message: correct ? `${spin.membership.user.name}: загадка отгадана целиком` : `${spin.membership.user.name}: попытка назвать загадку не удалась`,
                points: pointsAwarded || undefined
            }
        });
    });
    return {
        correct,
        pointsAwarded,
        solved: correct
    };
}
async function openLetter(membership, input) {
    if (membership.role !== "PLAYER") throw new Error("FORBIDDEN");
    const letter = normalizeLetter(input.letter);
    if (!letter) throw new Error("INVALID_LETTER");
    const spin = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].spin.findFirst({
        where: {
            id: input.spinId,
            roomId: membership.roomId,
            membershipId: membership.id,
            resolvedAt: null
        },
        include: {
            sector: true
        }
    });
    if (!spin) throw new Error("SPIN_NOT_FOUND");
    if (spin.sector.kind === "EMPTY") throw new Error("EMPTY_SECTOR");
    const season = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.findFirst({
        where: {
            roomId: membership.roomId,
            status: "ACTIVE"
        }
    });
    if (season?.supergameActive && membership.supergameVote !== "ACCEPTED") throw new Error("SUPERGAME_ONLY_ACCEPTED");
    const phrase = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].phrase.findFirst({
        where: {
            roomId: membership.roomId,
            status: season?.supergameActive ? "SUPERGAME" : "ACTIVE"
        },
        include: {
            letters: true
        }
    });
    if (!phrase) throw new Error("NO_PHRASE");
    if (phrase.letters.some((opened)=>opened.letter === letter)) throw new Error("LETTER_ALREADY_OPEN");
    const matches = phrase.text.toUpperCase().split("").filter((char)=>char === letter).length;
    const spinScore = getSpinScore(spin.sector.kind, spin.sector.points);
    const pointsAwarded = matches > 0 ? spinScore : 0;
    let completed = false;
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const resolved = await tx.spin.updateMany({
            where: {
                id: spin.id,
                roomId: membership.roomId,
                membershipId: membership.id,
                resolvedAt: null
            },
            data: {
                resolvedAt: new Date()
            }
        });
        if (resolved.count !== 1) throw new Error("SPIN_ALREADY_RESOLVED");
        if (matches > 0) {
            await tx.letterOpen.create({
                data: {
                    roomId: membership.roomId,
                    phraseId: phrase.id,
                    membershipId: membership.id,
                    spinId: spin.id,
                    letter,
                    pointsAwarded
                }
            });
        }
        await tx.roomMembership.update({
            where: {
                id: membership.id
            },
            data: {
                points: {
                    increment: pointsAwarded
                },
                successfulGuesses: matches > 0 ? {
                    increment: 1
                } : undefined
            }
        });
        completed = matches > 0 ? await isPhraseCompleteTx(tx, phrase.id, phrase.text) : false;
        if (completed) {
            await tx.roomMembership.update({
                where: {
                    id: membership.id
                },
                data: {
                    points: {
                        increment: 50
                    }
                }
            });
            if (season?.supergameActive) {
                await applySupergameSuccessTx(tx, membership.roomId);
                await tx.season.update({
                    where: {
                        id: season.id
                    },
                    data: {
                        status: "FINISHED",
                        endDate: new Date(),
                        supergameActive: false,
                        supergameVoting: false
                    }
                });
            } else {
                await advancePhraseTx(tx, membership.roomId, phrase.id);
            }
        }
        await tx.gameEvent.create({
            data: {
                roomId: membership.roomId,
                membershipId: membership.id,
                type: "LETTER",
                message: matches > 0 ? `Буква «${letter}» открыта: ${matches} совпад.` : `Буквы «${letter}» нет на табло`,
                points: pointsAwarded + (completed ? 50 : 0) || undefined
            }
        });
    });
    return {
        letter,
        matches,
        pointsAwarded,
        completed
    };
}
async function claimReward(membership, rewardId) {
    if (membership.role !== "PLAYER") throw new Error("FORBIDDEN");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const [currentMembership, reward, room, pendingClaim] = await Promise.all([
            tx.roomMembership.findFirst({
                where: {
                    id: membership.id,
                    roomId: membership.roomId,
                    role: "PLAYER"
                }
            }),
            tx.reward.findFirst({
                where: {
                    id: rewardId,
                    roomId: membership.roomId,
                    available: true
                }
            }),
            tx.room.findUnique({
                where: {
                    id: membership.roomId
                }
            }),
            tx.rewardClaim.findFirst({
                where: {
                    roomId: membership.roomId,
                    membershipId: membership.id,
                    rewardId,
                    issuedAt: null
                }
            })
        ]);
        if (!currentMembership) throw new Error("FORBIDDEN");
        if (!reward) throw new Error("REWARD_NOT_FOUND");
        if (pendingClaim) throw new Error("REWARD_ALREADY_PENDING");
        const effectiveLimit = Math.floor((room?.rewardLimitRub ?? 2000) * currentMembership.rewardMultiplier);
        const updated = await tx.roomMembership.updateMany({
            where: {
                id: currentMembership.id,
                roomId: membership.roomId,
                points: {
                    gte: reward.pointsCost
                },
                totalRewardRub: {
                    lte: effectiveLimit - reward.rubleValue
                }
            },
            data: {
                points: {
                    decrement: reward.pointsCost
                },
                totalRewardRub: {
                    increment: reward.rubleValue
                }
            }
        });
        if (updated.count !== 1) {
            if (currentMembership.points < reward.pointsCost) throw new Error("NOT_ENOUGH_POINTS");
            throw new Error("CAP_EXCEEDED");
        }
        await tx.rewardClaim.create({
            data: {
                roomId: membership.roomId,
                membershipId: membership.id,
                rewardId: reward.id,
                pointsCost: reward.pointsCost,
                rubleValue: reward.rubleValue
            }
        });
        await tx.gameEvent.create({
            data: {
                roomId: membership.roomId,
                membershipId: membership.id,
                type: "REWARD",
                message: `Приз выбран: ${reward.label}`
            }
        });
    });
}
async function voteSupergame(membership, vote) {
    if (membership.role !== "PLAYER") throw new Error("FORBIDDEN");
    const season = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.findFirst({
        where: {
            roomId: membership.roomId,
            status: "ACTIVE"
        }
    });
    if (!season?.supergameVoting) throw new Error("VOTING_NOT_ACTIVE");
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        await tx.roomMembership.update({
            where: {
                id: membership.id
            },
            data: {
                supergameVote: vote
            }
        });
        if (vote === "DECLINED") {
            await tx.spinRight.deleteMany({
                where: {
                    roomId: membership.roomId,
                    membershipId: membership.id
                }
            });
        }
        const players = await tx.roomMembership.findMany({
            where: {
                roomId: membership.roomId,
                role: "PLAYER"
            }
        });
        const updated = players.map((player)=>player.id === membership.id ? {
                ...player,
                supergameVote: vote
            } : player);
        const allVoted = updated.length > 0 && updated.every((player)=>player.supergameVote !== "PENDING");
        const accepted = updated.some((player)=>player.supergameVote === "ACCEPTED");
        if (allVoted) {
            await tx.season.update({
                where: {
                    id: season.id
                },
                data: accepted ? {
                    supergameVoting: false,
                    supergameActive: true,
                    supergameStartedAt: new Date(),
                    supergameEndsAt: addHours(new Date(), SUPERGAME_HOURS)
                } : {
                    supergameVoting: false,
                    supergameActive: false,
                    status: "FINISHED",
                    endDate: new Date()
                }
            });
            await tx.gameEvent.create({
                data: {
                    roomId: membership.roomId,
                    membershipId: membership.id,
                    type: "SUPERGAME",
                    message: accepted ? "Суперигра началась. Таймер: 72 часа" : "Суперигра отменена голосованием"
                }
            });
        }
    });
}
function assertManager(membership) {
    if (membership.role !== "MANAGER") throw new Error("FORBIDDEN");
}
async function finalizeExpiredSupergame(season) {
    if (!season?.supergameActive || !season.supergameEndsAt || season.supergameEndsAt.getTime() > Date.now()) return season;
    await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].$transaction(async (tx)=>{
        const players = await tx.roomMembership.findMany({
            where: {
                roomId: season.roomId,
                supergameVote: "ACCEPTED"
            },
            select: {
                id: true,
                points: true
            }
        });
        for (const player of players){
            await tx.roomMembership.update({
                where: {
                    id: player.id
                },
                data: {
                    points: Math.floor(player.points * 0.5),
                    rewardMultiplier: 0.5
                }
            });
        }
        await tx.season.update({
            where: {
                id: season.id
            },
            data: {
                status: "FINISHED",
                endDate: new Date(),
                supergameActive: false,
                supergameVoting: false
            }
        });
    });
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.findUnique({
        where: {
            id: season.id
        }
    });
}
async function isPhraseCompleteTx(tx, phraseId, text) {
    const opened = await tx.letterOpen.findMany({
        where: {
            phraseId
        },
        select: {
            letter: true
        }
    });
    const openedSet = new Set(opened.map((item)=>item.letter));
    return getUniqueLetters(text).every((letter)=>openedSet.has(letter));
}
async function openAllPhraseLettersTx(tx, roomId, phraseId, text, membershipId, spinId) {
    const opened = await tx.letterOpen.findMany({
        where: {
            phraseId
        },
        select: {
            letter: true
        }
    });
    const openedSet = new Set(opened.map((item)=>item.letter));
    const letters = getUniqueLetters(text).filter((letter)=>!openedSet.has(letter));
    for (const letter of letters){
        await tx.letterOpen.create({
            data: {
                roomId,
                phraseId,
                membershipId,
                spinId,
                letter,
                pointsAwarded: 0
            }
        });
    }
}
async function applySupergameSuccessTx(tx, roomId) {
    const players = await tx.roomMembership.findMany({
        where: {
            roomId,
            role: "PLAYER",
            supergameVote: "ACCEPTED"
        },
        select: {
            id: true,
            points: true
        }
    });
    for (const player of players){
        await tx.roomMembership.update({
            where: {
                id: player.id
            },
            data: {
                points: Math.floor(player.points * 1.5),
                rewardMultiplier: 1.5
            }
        });
    }
}
async function advancePhraseTx(tx, roomId, currentPhraseId) {
    const current = await tx.phrase.findUnique({
        where: {
            id: currentPhraseId
        }
    });
    await tx.phrase.update({
        where: {
            id: currentPhraseId
        },
        data: {
            status: "SOLVED"
        }
    });
    const next = await tx.phrase.findFirst({
        where: {
            roomId,
            status: "FUTURE"
        },
        orderBy: {
            createdAt: "asc"
        }
    });
    if (next) {
        await tx.phrase.update({
            where: {
                id: next.id
            },
            data: {
                status: "ACTIVE",
                expiresAt: addHours(new Date(), PHRASE_HOURS)
            }
        });
    } else {
        await tx.phrase.create({
            data: {
                roomId,
                seasonId: current?.seasonId,
                question: "Новая загадка готовится",
                text: "НОВАЯ ЗАГАДКА ГОТОВИТСЯ",
                status: "ACTIVE",
                expiresAt: addHours(new Date(), PHRASE_HOURS)
            }
        });
    }
}
async function getOrCreateActiveSeason(roomId) {
    const active = await __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.findFirst({
        where: {
            roomId,
            status: "ACTIVE"
        }
    });
    if (active) return active;
    return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].season.create({
        data: {
            roomId,
            title: "Новый сезон",
            status: "ACTIVE",
            startDate: new Date()
        }
    });
}
function getPhraseByStatus(phrases, status) {
    return phrases.find((phrase)=>phrase.status === status);
}
function normalizePhrase(text) {
    return text.trim().toUpperCase().replace(/\s+/g, " ");
}
function normalizeQuestion(text) {
    return text.trim().replace(/\s+/g, " ");
}
function normalizeName(text) {
    return text.trim().replace(/\s+/g, " ");
}
function getBaseBonus(kind) {
    return kind === "POINTS" || kind === "MULTIPLIER" || kind === "EMPTY" ? BASE_SPIN_BONUS : 0;
}
function getSpinScore(kind, points) {
    if (kind === "POINTS") return BASE_SPIN_BONUS + (points ?? 0);
    if (kind === "MULTIPLIER") return BASE_SPIN_BONUS * 2;
    if (kind === "EMPTY") return BASE_SPIN_BONUS;
    return 0;
}
function normalizeLetter(text) {
    return text.trim().toUpperCase().replace(/[^А-ЯЁA-Z]/g, "").slice(0, 1);
}
function getUniqueLetters(text) {
    return Array.from(new Set(text.toUpperCase().replace(/[^А-ЯЁA-Z]/g, "").split("")));
}
function mapEventType(type) {
    if (type === "SPIN") return "spin";
    if (type === "LETTER") return "guess";
    if (type === "SALE") return "sale";
    if (type === "SPINS_ADDED") return "spins";
    if (type === "PHRASE") return "solve";
    return "spins";
}
function formatRelative(date) {
    const diffMinutes = Math.max(0, Math.round((Date.now() - date.getTime()) / 60000));
    if (diffMinutes < 1) return "только что";
    if (diffMinutes < 60) return `${diffMinutes} мин назад`;
    const hours = Math.floor(diffMinutes / 60);
    if (hours < 24) return `${hours} ч назад`;
    return `${Math.floor(hours / 24)} дн назад`;
}
function addHours(date, hours) {
    return new Date(date.getTime() + hours * 60 * 60 * 1000);
}
}),
"[externals]/next/dist/server/app-render/after-task-async-storage.external.js [external] (next/dist/server/app-render/after-task-async-storage.external.js, cjs)", ((__turbopack_context__, module, exports) => {

const mod = __turbopack_context__.x("next/dist/server/app-render/after-task-async-storage.external.js", () => require("next/dist/server/app-render/after-task-async-storage.external.js"));

module.exports = mod;
}),
"[project]/src/lib/http.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "fail",
    ()=>fail,
    "ok",
    ()=>ok,
    "readJson",
    ()=>readJson
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/server.js [app-route] (ecmascript)");
;
function ok(data) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json(data);
}
function fail(error, status = 400) {
    return __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$server$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["NextResponse"].json({
        error
    }, {
        status
    });
}
async function readJson(request) {
    return await request.json();
}
}),
"[project]/src/lib/session.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "clearSession",
    ()=>clearSession,
    "getSessionMembership",
    ()=>getSessionMembership,
    "requireMembership",
    ()=>requireMembership,
    "setSession",
    ()=>setSession
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/headers.js [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__ = __turbopack_context__.i("[externals]/crypto [external] (crypto, cjs)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/prisma.ts [app-route] (ecmascript)");
;
;
;
const COOKIE_NAME = "pdc_session";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 30;
async function setSession(membershipId) {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    const payload = encodePayload({
        membershipId,
        issuedAt: Date.now()
    });
    const value = `${payload}.${signPayload(payload)}`;
    cookieStore.set(COOKIE_NAME, value, {
        httpOnly: true,
        sameSite: "lax",
        secure: ("TURBOPACK compile-time value", "development") === "production",
        path: "/",
        maxAge: COOKIE_MAX_AGE
    });
}
async function clearSession() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    cookieStore.delete(COOKIE_NAME);
}
async function getSessionMembership() {
    const cookieStore = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$headers$2e$js__$5b$app$2d$route$5d$__$28$ecmascript$29$__["cookies"])();
    const raw = cookieStore.get(COOKIE_NAME)?.value;
    if (!raw) return null;
    try {
        const payload = verifySessionCookie(raw);
        if (!payload.membershipId) return null;
        return __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$prisma$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["prisma"].roomMembership.findUnique({
            where: {
                id: payload.membershipId
            },
            include: {
                user: true,
                room: true
            }
        });
    } catch  {
        return null;
    }
}
async function requireMembership(role) {
    const membership = await getSessionMembership();
    if (!membership || role && membership.role !== role) {
        throw new Error("FORBIDDEN");
    }
    return membership;
}
function encodePayload(payload) {
    return Buffer.from(JSON.stringify(payload)).toString("base64url");
}
function verifySessionCookie(raw) {
    const [payload, signature] = raw.split(".");
    if (!payload || !signature || !isValidSignature(payload, signature)) {
        throw new Error("INVALID_SESSION");
    }
    const parsed = JSON.parse(Buffer.from(payload, "base64url").toString("utf8"));
    if (!parsed.issuedAt || Date.now() - parsed.issuedAt > COOKIE_MAX_AGE * 1000) {
        throw new Error("EXPIRED_SESSION");
    }
    return parsed;
}
function signPayload(payload) {
    return (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["createHmac"])("sha256", getSessionSecret()).update(payload).digest("base64url");
}
function isValidSignature(payload, signature) {
    const expected = signPayload(payload);
    const left = Buffer.from(signature);
    const right = Buffer.from(expected);
    return left.length === right.length && (0, __TURBOPACK__imported__module__$5b$externals$5d2f$crypto__$5b$external$5d$__$28$crypto$2c$__cjs$29$__["timingSafeEqual"])(left, right);
}
function getSessionSecret() {
    const secret = process.env.SESSION_SECRET;
    if (secret) return secret;
    if ("TURBOPACK compile-time falsy", 0) //TURBOPACK unreachable
    ;
    return "dev-only-session-secret-change-me";
}
}),
"[project]/app/api/manager/route.ts [app-route] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "POST",
    ()=>POST
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/game.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/http.ts [app-route] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/lib/session.ts [app-route] (ecmascript)");
;
;
;
async function POST(request) {
    try {
        const input = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["readJson"])(request);
        const manager = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$session$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["requireMembership"])("MANAGER");
        if (input.action === "addSpins") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addSpinRights"])(manager, input.playerMembershipId, input.count);
        if (input.action === "createPlayer") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["createPlayer"])(manager, input.playerName);
        if (input.action === "sale") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["registerSale"])(manager, input.playerMembershipId, input.amount);
        if (input.action === "decreasePoints") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["decreasePlayerPoints"])(manager, input.playerMembershipId, input.points);
        if (input.action === "rewardLimit") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setRewardLimit"])(manager, input.rewardLimitRub);
        if (input.action === "activePhrase") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["setActivePhrase"])(manager, {
            question: input.question ?? "",
            answer: input.answer ?? input.text ?? ""
        });
        if (input.action === "futurePhrase") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["addFuturePhrase"])(manager, {
            question: input.question ?? "",
            answer: input.answer ?? input.text ?? ""
        });
        if (input.action === "newSeason") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startNewSeason"])(manager, input.title);
        if (input.action === "supergame") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["startSupergame"])(manager, {
            question: input.question ?? "",
            answer: input.answer ?? input.text ?? ""
        });
        if (input.action === "reward") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["upsertReward"])(manager, input);
        if (input.action === "deleteReward") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["deleteReward"])(manager, input.rewardId);
        if (input.action === "issueRewardClaim") await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["markRewardClaimIssued"])(manager, input.claimId);
        const snapshot = await (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$game$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["getRoomSnapshot"])(manager.id);
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["ok"])({
            snapshot
        });
    } catch (error) {
        const message = error instanceof Error && error.message === "FORBIDDEN" ? "Доступ только для руководителя" : "Действие не выполнено";
        return (0, __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$lib$2f$http$2e$ts__$5b$app$2d$route$5d$__$28$ecmascript$29$__["fail"])(message, 403);
    }
}
}),
];

//# sourceMappingURL=%5Broot-of-the-server%5D__0w1cq6u._.js.map