module.exports = [
"[project]/src/app/components/ActivityFeed.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "ActivityFeed",
    ()=>ActivityFeed
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function ActivityFeed({ items }) {
    const getIcon = (type)=>{
        switch(type){
            case "spin":
                return "🎰";
            case "guess":
                return "💡";
            case "solve":
                return "🎉";
            case "sale":
                return "💰";
            case "spins":
                return "🎡";
            default:
                return "⭐";
        }
    };
    const getColorStyle = (type)=>{
        switch(type){
            case "spin":
                return {
                    border: "border-purple-400/50",
                    bg: "from-slate-900 via-purple-950 to-slate-900",
                    glow: "0_0_20px_rgba(168,85,247,0.4),inset_0_2px_10px_rgba(168,85,247,0.1)",
                    badgeBg: "bg-purple-500/20 border-purple-400/40",
                    badgeText: "text-purple-300"
                };
            case "guess":
                return {
                    border: "border-cyan-400/50",
                    bg: "from-slate-900 via-cyan-950 to-slate-900",
                    glow: "0_0_20px_rgba(34,211,238,0.4),inset_0_2px_10px_rgba(34,211,238,0.1)",
                    badgeBg: "bg-cyan-500/20 border-cyan-400/40",
                    badgeText: "text-cyan-300"
                };
            case "solve":
                return {
                    border: "border-amber-400/50",
                    bg: "from-slate-900 via-amber-950 to-slate-900",
                    glow: "0_0_20px_rgba(251,191,36,0.4),inset_0_2px_10px_rgba(251,191,36,0.1)",
                    badgeBg: "bg-amber-500/20 border-amber-400/40",
                    badgeText: "text-amber-300"
                };
            case "sale":
                return {
                    border: "border-pink-400/50",
                    bg: "from-slate-900 via-pink-950 to-slate-900",
                    glow: "0_0_20px_rgba(236,72,153,0.4),inset_0_2px_10px_rgba(236,72,153,0.1)",
                    badgeBg: "bg-pink-500/20 border-pink-400/40",
                    badgeText: "text-pink-300"
                };
            case "spins":
                return {
                    border: "border-teal-400/50",
                    bg: "from-slate-900 via-teal-950 to-slate-900",
                    glow: "0_0_20px_rgba(20,184,166,0.4),inset_0_2px_10px_rgba(20,184,166,0.1)",
                    badgeBg: "bg-teal-500/20 border-teal-400/40",
                    badgeText: "text-teal-300"
                };
            default:
                return {
                    border: "border-gray-400/50",
                    bg: "from-slate-900 to-slate-900",
                    glow: "0_0_10px_rgba(100,100,100,0.3)",
                    badgeBg: "bg-gray-500/20 border-gray-400/40",
                    badgeText: "text-gray-300"
                };
        }
    };
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-br from-purple-500/20 via-pink-500/20 to-purple-500/20 rounded-2xl blur-xl"
            }, void 0, false, {
                fileName: "[project]/src/app/components/ActivityFeed.tsx",
                lineNumber: 40,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative overflow-hidden rounded-2xl border-2 border-purple-500/40 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-5 shadow-[0_0_40px_rgba(168,85,247,0.4),inset_0_2px_20px_rgba(168,85,247,0.05)] sm:border-3 sm:p-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent rounded-t-2xl"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ActivityFeed.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "relative text-xl bg-gradient-to-r from-purple-200 via-pink-200 to-purple-200 bg-clip-text text-transparent mb-5 uppercase tracking-widest",
                        style: {
                            fontWeight: 800
                        },
                        children: "Последние события"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/ActivityFeed.tsx",
                        lineNumber: 43,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative space-y-3 max-h-[600px] overflow-y-auto pr-2",
                        style: {
                            scrollbarWidth: "thin",
                            scrollbarColor: "rgba(168, 85, 247, 0.5) rgba(100, 100, 100, 0.1)"
                        },
                        children: [
                            items.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-purple-300/70 text-sm",
                                children: "События появятся после первых ходов."
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                lineNumber: 48,
                                columnNumber: 34
                            }, this),
                            items.map((item)=>{
                                const cs = getColorStyle(item.type);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: `group relative overflow-hidden rounded-xl border-2 p-3 transition-all duration-300 hover:scale-[1.02] sm:p-4 ${cs.border} bg-gradient-to-br ${cs.bg}`,
                                    style: {
                                        boxShadow: cs.glow
                                    },
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                            lineNumber: 53,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                            lineNumber: 54,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                            className: "relative flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-4",
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "text-2xl drop-shadow-[0_0_10px_currentColor] flex-shrink-0",
                                                    children: getIcon(item.type)
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                    lineNumber: 56,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex-1 min-w-0",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-white text-sm mb-1",
                                                            style: {
                                                                fontWeight: 600
                                                            },
                                                            children: item.player
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                            lineNumber: 58,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                            className: "text-gray-400 text-xs leading-snug",
                                                            children: item.action
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                            lineNumber: 59,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                    lineNumber: 57,
                                                    columnNumber: 19
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-wrap items-center gap-2 sm:flex-shrink-0",
                                                    children: [
                                                        item.type === "spins" && item.spinCount !== undefined && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: `px-3 py-1.5 rounded-lg border ${cs.badgeBg} flex items-center gap-1.5`,
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: "text-sm",
                                                                    children: "🎡"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                                    lineNumber: 64,
                                                                    columnNumber: 25
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                    className: `${cs.badgeText} text-sm`,
                                                                    style: {
                                                                        fontWeight: 800
                                                                    },
                                                                    children: item.spinCount
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                                    lineNumber: 65,
                                                                    columnNumber: 25
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                            lineNumber: 63,
                                                            columnNumber: 23
                                                        }, this),
                                                        item.points !== undefined && item.type !== "spins" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "px-3 py-1 bg-amber-500/20 rounded-lg border border-amber-400/40",
                                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                                className: "text-amber-300 text-sm",
                                                                style: {
                                                                    fontWeight: 700
                                                                },
                                                                children: [
                                                                    "+",
                                                                    item.points
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                                lineNumber: 70,
                                                                columnNumber: 25
                                                            }, this)
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                            lineNumber: 69,
                                                            columnNumber: 23
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-xs text-gray-500 whitespace-nowrap",
                                                            children: item.timestamp
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                            lineNumber: 73,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, void 0, true, {
                                                    fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                                    lineNumber: 61,
                                                    columnNumber: 19
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                            lineNumber: 55,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, item.id, true, {
                                    fileName: "[project]/src/app/components/ActivityFeed.tsx",
                                    lineNumber: 52,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/ActivityFeed.tsx",
                        lineNumber: 47,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/ActivityFeed.tsx",
                lineNumber: 41,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/ActivityFeed.tsx",
        lineNumber: 39,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/components/GameWheel.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GameWheel",
    ()=>GameWheel
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
;
;
const SECTORS = [
    {
        value: "50",
        fill: "#7c2d12",
        stroke: "#f59e0b",
        textColor: "#fef3c7"
    },
    {
        value: "x2",
        fill: "#831843",
        stroke: "#ec4899",
        textColor: "#fce7f3"
    },
    {
        value: "10",
        fill: "#2e1065",
        stroke: "#a855f7",
        textColor: "#f5f3ff"
    },
    {
        value: "+1",
        match: "+1 буква",
        fill: "#0c4a6e",
        stroke: "#0ea5e9",
        textColor: "#e0f2fe",
        subValue: "буква"
    },
    {
        value: "40",
        fill: "#78350f",
        stroke: "#f59e0b",
        textColor: "#fef3c7"
    },
    {
        value: "Пусто",
        fill: "#0f172a",
        stroke: "#475569",
        textColor: "#94a3b8"
    },
    {
        value: "20",
        fill: "#3b0764",
        stroke: "#c084fc",
        textColor: "#faf5ff"
    },
    {
        value: "30",
        fill: "#134e4a",
        stroke: "#14b8a6",
        textColor: "#ccfbf1"
    }
];
const CX = 200;
const CY = 200;
const OUTER_R = 170;
const INNER_R = 44;
const TEXT_R = 116;
const N = SECTORS.length;
const SECTOR_ANGLE = 360 / N;
const toRad = (deg)=>deg * Math.PI / 180;
function getSectorPath(i) {
    const startDeg = i * SECTOR_ANGLE - 90;
    const endDeg = startDeg + SECTOR_ANGLE;
    const s = toRad(startDeg);
    const e = toRad(endDeg);
    const x1 = CX + OUTER_R * Math.cos(s);
    const y1 = CY + OUTER_R * Math.sin(s);
    const x2 = CX + OUTER_R * Math.cos(e);
    const y2 = CY + OUTER_R * Math.sin(e);
    const xi1 = CX + INNER_R * Math.cos(s);
    const yi1 = CY + INNER_R * Math.sin(s);
    const xi2 = CX + INNER_R * Math.cos(e);
    const yi2 = CY + INNER_R * Math.sin(e);
    return `M ${xi1} ${yi1} L ${x1} ${y1} A ${OUTER_R} ${OUTER_R} 0 0 1 ${x2} ${y2} L ${xi2} ${yi2} A ${INNER_R} ${INNER_R} 0 0 0 ${xi1} ${yi1} Z`;
}
function getTextPos(i) {
    const midDeg = i * SECTOR_ANGLE - 90 + SECTOR_ANGLE / 2;
    return {
        x: CX + TEXT_R * Math.cos(toRad(midDeg)),
        y: CY + TEXT_R * Math.sin(toRad(midDeg)),
        rotate: midDeg + 90
    };
}
function getDividerLine(i) {
    const angleDeg = i * SECTOR_ANGLE - 90;
    const rad = toRad(angleDeg);
    return {
        x1: CX + INNER_R * Math.cos(rad),
        y1: CY + INNER_R * Math.sin(rad),
        x2: CX + OUTER_R * Math.cos(rad),
        y2: CY + OUTER_R * Math.sin(rad)
    };
}
function GameWheel({ spinning, result }) {
    const [rotation, setRotation] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(0);
    const spinInitiatedRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(false);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        if (spinning && !spinInitiatedRef.current) {
            spinInitiatedRef.current = true;
            const targetSector = Math.max(0, SECTORS.findIndex((sector)=>sector.value === result || sector.match === result));
            const targetCenter = -90 + targetSector * SECTOR_ANGLE + SECTOR_ANGLE / 2;
            const targetMod = ((-90 - targetCenter) % 360 + 360) % 360;
            setRotation((prev)=>{
                const currentMod = (prev % 360 + 360) % 360;
                const delta = (targetMod - currentMod + 360) % 360;
                return prev + 7 * 360 + delta;
            });
        }
        if (!spinning) {
            spinInitiatedRef.current = false;
        }
    }, [
        spinning,
        result
    ]);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative flex flex-col items-center mx-auto h-[360px] w-full max-w-[340px] sm:h-[440px] sm:max-w-[420px] lg:h-[540px] lg:max-w-[500px]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 left-1/2 -translate-x-1/2 w-0.5 h-8 sm:h-12 bg-gradient-to-b from-amber-300/90 to-transparent blur-[2px]"
            }, void 0, false, {
                fileName: "[project]/src/app/components/GameWheel.tsx",
                lineNumber: 92,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 left-[38%] w-px h-8 sm:h-10 bg-gradient-to-b from-cyan-300/70 to-transparent blur-[2px]"
            }, void 0, false, {
                fileName: "[project]/src/app/components/GameWheel.tsx",
                lineNumber: 93,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute top-0 right-[38%] w-px h-8 sm:h-10 bg-gradient-to-b from-pink-300/70 to-transparent blur-[2px]"
            }, void 0, false, {
                fileName: "[project]/src/app/components/GameWheel.tsx",
                lineNumber: 94,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 flex items-center justify-center pointer-events-none",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "h-64 w-64 rounded-full bg-gradient-to-br from-purple-600/25 via-pink-500/15 to-cyan-500/20 blur-[45px] animate-pulse sm:h-80 sm:w-80 lg:h-96 lg:w-96 lg:blur-[60px]"
                }, void 0, false, {
                    fileName: "[project]/src/app/components/GameWheel.tsx",
                    lineNumber: 97,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/GameWheel.tsx",
                lineNumber: 96,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-30 mb-[-6px]",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                    className: "h-7 w-10 sm:h-9 sm:w-12",
                    viewBox: "0 0 48 36",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                    id: "ptrGrad",
                                    x1: "0",
                                    y1: "0",
                                    x2: "0",
                                    y2: "1",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "0%",
                                            stopColor: "#fcd34d"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/GameWheel.tsx",
                                            lineNumber: 104,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                            offset: "100%",
                                            stopColor: "#b45309"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/GameWheel.tsx",
                                            lineNumber: 105,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                    lineNumber: 103,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                    id: "ptrGlow",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                            stdDeviation: "2.5",
                                            result: "blur"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/GameWheel.tsx",
                                            lineNumber: 108,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                            children: [
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                    in: "blur"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                                    lineNumber: 110,
                                                    columnNumber: 17
                                                }, this),
                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                    in: "SourceGraphic"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                                    lineNumber: 111,
                                                    columnNumber: 17
                                                }, this)
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/GameWheel.tsx",
                                            lineNumber: 109,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                    lineNumber: 107,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/GameWheel.tsx",
                            lineNumber: 102,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "24,34 6,4 42,4",
                            fill: "rgba(0,0,0,0.4)",
                            transform: "translate(2,2)"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/GameWheel.tsx",
                            lineNumber: 115,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "24,34 6,4 42,4",
                            fill: "url(#ptrGrad)",
                            stroke: "#fbbf24",
                            strokeWidth: "1.5",
                            filter: "url(#ptrGlow)"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/GameWheel.tsx",
                            lineNumber: 116,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("polygon", {
                            points: "24,34 6,4 15,4",
                            fill: "rgba(255,255,255,0.2)"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/GameWheel.tsx",
                            lineNumber: 117,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/GameWheel.tsx",
                    lineNumber: 101,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/GameWheel.tsx",
                lineNumber: 100,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("svg", {
                viewBox: "0 0 400 400",
                width: "100%",
                height: "100%",
                className: "max-h-[330px] max-w-[330px] sm:max-h-[410px] sm:max-w-[410px] lg:max-h-[470px] lg:max-w-[470px]",
                style: {
                    zIndex: 10,
                    position: "relative",
                    overflow: "visible"
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("defs", {
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                id: "outerGlow",
                                x: "-30%",
                                y: "-30%",
                                width: "160%",
                                height: "160%",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                        stdDeviation: "6",
                                        result: "blur"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 124,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                in: "blur"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                                lineNumber: 126,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                in: "SourceGraphic"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                                lineNumber: 127,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 125,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                lineNumber: 123,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("filter", {
                                id: "hubGlow",
                                x: "-60%",
                                y: "-60%",
                                width: "220%",
                                height: "220%",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feGaussianBlur", {
                                        stdDeviation: "5",
                                        result: "blur"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 131,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMerge", {
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                in: "blur"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                                lineNumber: 133,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("feMergeNode", {
                                                in: "SourceGraphic"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                                lineNumber: 134,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 132,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                lineNumber: 130,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("radialGradient", {
                                id: "hubGrad",
                                cx: "35%",
                                cy: "30%",
                                r: "70%",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "0%",
                                        stopColor: "#fef9c3"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 138,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "40%",
                                        stopColor: "#fbbf24"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 139,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "100%",
                                        stopColor: "#92400e"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 140,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                lineNumber: 137,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("linearGradient", {
                                id: "ringGrad1",
                                x1: "0",
                                y1: "0",
                                x2: "1",
                                y2: "1",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "0%",
                                        stopColor: "#f59e0b",
                                        stopOpacity: "0.9"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 143,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "33%",
                                        stopColor: "#ec4899",
                                        stopOpacity: "0.8"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 144,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "66%",
                                        stopColor: "#a855f7",
                                        stopOpacity: "0.9"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 145,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("stop", {
                                        offset: "100%",
                                        stopColor: "#06b6d4",
                                        stopOpacity: "0.8"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/GameWheel.tsx",
                                        lineNumber: 146,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/GameWheel.tsx",
                                lineNumber: 142,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 122,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: CX,
                        cy: CY,
                        r: OUTER_R + 18,
                        fill: "none",
                        stroke: "rgba(168,85,247,0.25)",
                        strokeWidth: "28",
                        filter: "url(#outerGlow)"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 150,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: CX,
                        cy: CY,
                        r: OUTER_R + 7,
                        fill: "none",
                        stroke: "url(#ringGrad1)",
                        strokeWidth: "9",
                        filter: "url(#outerGlow)"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 151,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: CX,
                        cy: CY,
                        r: OUTER_R + 2,
                        fill: "none",
                        stroke: "rgba(0,0,0,0.6)",
                        strokeWidth: "3"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 152,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                        style: {
                            transformBox: "fill-box",
                            transformOrigin: "center center",
                            transform: `rotate(${rotation}deg)`,
                            transition: spinning ? "transform 4.2s cubic-bezier(0.08, 0.82, 0.17, 1)" : "none"
                        },
                        children: [
                            SECTORS.map((sector, i)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: getSectorPath(i),
                                    fill: sector.fill,
                                    stroke: sector.stroke,
                                    strokeWidth: "1.5"
                                }, sector.value, false, {
                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                    lineNumber: 163,
                                    columnNumber: 13
                                }, this)),
                            SECTORS.map((_, i)=>{
                                const startDeg = i * SECTOR_ANGLE - 90;
                                const endDeg = startDeg + SECTOR_ANGLE;
                                const s = toRad(startDeg);
                                const e = toRad(endDeg);
                                const hr = OUTER_R * 0.55;
                                const hx1 = CX + hr * Math.cos(s);
                                const hy1 = CY + hr * Math.sin(s);
                                const hx2 = CX + hr * Math.cos(e);
                                const hy2 = CY + hr * Math.sin(e);
                                const xi1 = CX + INNER_R * Math.cos(s);
                                const yi1 = CY + INNER_R * Math.sin(s);
                                const xi2 = CX + INNER_R * Math.cos(e);
                                const yi2 = CY + INNER_R * Math.sin(e);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("path", {
                                    d: `M ${xi1} ${yi1} L ${hx1} ${hy1} A ${hr} ${hr} 0 0 1 ${hx2} ${hy2} L ${xi2} ${yi2} A ${INNER_R} ${INNER_R} 0 0 0 ${xi1} ${yi1} Z`,
                                    fill: "rgba(255,255,255,0.06)"
                                }, `hi-${i}`, false, {
                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                    lineNumber: 180,
                                    columnNumber: 20
                                }, this);
                            }),
                            SECTORS.map((_, i)=>{
                                const ln = getDividerLine(i);
                                return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("line", {
                                    x1: ln.x1,
                                    y1: ln.y1,
                                    x2: ln.x2,
                                    y2: ln.y2,
                                    stroke: "rgba(255,255,255,0.25)",
                                    strokeWidth: "1.5"
                                }, `div-${i}`, false, {
                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                    lineNumber: 185,
                                    columnNumber: 20
                                }, this);
                            }),
                            SECTORS.map((sector, i)=>{
                                const pos = getTextPos(i);
                                const fontSize = sector.value === "Пусто" ? 12 : sector.value.length > 2 ? 14 : 22;
                                return sector.subValue ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("g", {
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: pos.x,
                                            y: pos.y - 9,
                                            textAnchor: "middle",
                                            dominantBaseline: "middle",
                                            transform: `rotate(${pos.rotate}, ${pos.x}, ${pos.y})`,
                                            fill: sector.textColor,
                                            fontSize: "20",
                                            fontWeight: "900",
                                            fontFamily: "system-ui, sans-serif",
                                            style: {
                                                paintOrder: "stroke fill",
                                                stroke: "rgba(0,0,0,0.5)",
                                                strokeWidth: 3
                                            },
                                            children: sector.value
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/GameWheel.tsx",
                                            lineNumber: 193,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                            x: pos.x,
                                            y: pos.y + 11,
                                            textAnchor: "middle",
                                            dominantBaseline: "middle",
                                            transform: `rotate(${pos.rotate}, ${pos.x}, ${pos.y})`,
                                            fill: sector.textColor,
                                            fontSize: "11",
                                            fontWeight: "800",
                                            fontFamily: "system-ui, sans-serif",
                                            style: {
                                                paintOrder: "stroke fill",
                                                stroke: "rgba(0,0,0,0.5)",
                                                strokeWidth: 2
                                            },
                                            children: sector.subValue
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/GameWheel.tsx",
                                            lineNumber: 196,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, `txt-${sector.value}`, true, {
                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                    lineNumber: 192,
                                    columnNumber: 15
                                }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("text", {
                                    x: pos.x,
                                    y: pos.y,
                                    textAnchor: "middle",
                                    dominantBaseline: "middle",
                                    transform: `rotate(${pos.rotate}, ${pos.x}, ${pos.y})`,
                                    fill: sector.textColor,
                                    fontSize: fontSize,
                                    fontWeight: "900",
                                    fontFamily: "system-ui, sans-serif",
                                    style: {
                                        paintOrder: "stroke fill",
                                        stroke: "rgba(0,0,0,0.6)",
                                        strokeWidth: 3
                                    },
                                    children: sector.value
                                }, `txt-${sector.value}`, false, {
                                    fileName: "[project]/src/app/components/GameWheel.tsx",
                                    lineNumber: 201,
                                    columnNumber: 15
                                }, this);
                            })
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 154,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: CX,
                        cy: CY,
                        r: INNER_R + 8,
                        fill: "rgba(15,23,42,0.9)",
                        stroke: "rgba(251,191,36,0.4)",
                        strokeWidth: "2"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 208,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: CX,
                        cy: CY,
                        r: INNER_R + 3,
                        fill: "url(#hubGrad)",
                        stroke: "#fbbf24",
                        strokeWidth: "2.5",
                        filter: "url(#hubGlow)"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 209,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("ellipse", {
                        cx: CX - 10,
                        cy: CY - 10,
                        rx: 14,
                        ry: 10,
                        fill: "rgba(255,255,255,0.3)",
                        transform: `rotate(-30, ${CX}, ${CY})`
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 210,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: CX,
                        cy: CY,
                        r: 8,
                        fill: "rgba(120,53,15,0.8)",
                        stroke: "rgba(251,191,36,0.6)",
                        strokeWidth: "1.5"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 211,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                        cx: CX,
                        cy: CY,
                        r: 4,
                        fill: "rgba(254,243,199,0.9)"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/GameWheel.tsx",
                        lineNumber: 212,
                        columnNumber: 9
                    }, this),
                    Array.from({
                        length: 16
                    }).map((_, i)=>{
                        const angleDeg = i * (360 / 16) - 90;
                        const sr = OUTER_R + 3;
                        const sx = CX + sr * Math.cos(toRad(angleDeg));
                        const sy = CY + sr * Math.sin(toRad(angleDeg));
                        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("circle", {
                            cx: sx,
                            cy: sy,
                            r: 3,
                            fill: i % 2 === 0 ? "#fbbf24" : "#c084fc",
                            stroke: "rgba(255,255,255,0.3)",
                            strokeWidth: "0.5"
                        }, `stud-${i}`, false, {
                            fileName: "[project]/src/app/components/GameWheel.tsx",
                            lineNumber: 219,
                            columnNumber: 18
                        }, this);
                    })
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/GameWheel.tsx",
                lineNumber: 121,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute bottom-0 left-1/2 h-12 w-56 -translate-x-1/2 bg-gradient-to-t from-purple-500/20 via-pink-400/10 to-transparent blur-2xl sm:h-16 sm:w-72"
            }, void 0, false, {
                fileName: "[project]/src/app/components/GameWheel.tsx",
                lineNumber: 223,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/GameWheel.tsx",
        lineNumber: 91,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/components/Navigation.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "Navigation",
    ()=>Navigation
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function Navigation({ currentView, onViewChange, isManager, roomCode, seasonTitle, playerName, onLeave, busy, supergameActive }) {
    const playerViews = [
        {
            id: "dashboard",
            label: "Игра",
            icon: "◉"
        },
        {
            id: "leaderboard",
            label: "Лидеры",
            icon: "♛"
        },
        {
            id: "prizes",
            label: "Призы",
            icon: "◆"
        }
    ];
    const views = isManager ? [
        ...playerViews,
        {
            id: "selectedRewards",
            label: "Выбранные призы",
            icon: "◇"
        },
        {
            id: "manager",
            label: "Управление",
            icon: "⚙"
        }
    ] : playerViews;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("nav", {
        className: "relative border-b-4 border-purple-400/40 bg-gradient-to-r from-slate-950 via-purple-950 to-slate-950 shadow-[0_8px_40px_rgba(168,85,247,0.5)]",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-b from-purple-500/10 via-transparent to-transparent"
            }, void 0, false, {
                fileName: "[project]/src/app/components/Navigation.tsx",
                lineNumber: 35,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "flex flex-col justify-between gap-5 xl:flex-row xl:items-center",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 items-center gap-3 sm:gap-6",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "text-4xl drop-shadow-[0_0_20px_rgba(251,191,36,0.8)] sm:text-5xl",
                                    children: "◉"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/Navigation.tsx",
                                    lineNumber: 39,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "min-w-0",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                            className: "mb-1 bg-gradient-to-r from-amber-300 via-yellow-200 to-amber-300 bg-clip-text text-2xl text-transparent sm:text-3xl lg:text-4xl",
                                            style: {
                                                fontWeight: 900,
                                                letterSpacing: 0
                                            },
                                            children: "ПОЛЕ ЧУДЕС"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/components/Navigation.tsx",
                                            lineNumber: 41,
                                            columnNumber: 15
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                            className: "text-xs uppercase tracking-widest text-purple-300 sm:text-sm",
                                            style: {
                                                fontWeight: 600
                                            },
                                            children: [
                                                seasonTitle || "Игровой сезон",
                                                " · комната ",
                                                roomCode || "------",
                                                " · ",
                                                playerName
                                            ]
                                        }, void 0, true, {
                                            fileName: "[project]/src/app/components/Navigation.tsx",
                                            lineNumber: 44,
                                            columnNumber: 15
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/components/Navigation.tsx",
                                    lineNumber: 40,
                                    columnNumber: 13
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/Navigation.tsx",
                            lineNumber: 38,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex flex-wrap items-center gap-2 sm:gap-3",
                            children: [
                                views.map((view)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        onClick: ()=>onViewChange(view.id),
                                        className: `
                  relative overflow-hidden rounded-xl border-2 px-4 py-3 text-sm transition-all duration-300 sm:px-6 sm:py-4 sm:text-base
                  ${currentView === view.id ? "scale-105 border-purple-400 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 text-white shadow-[0_0_40px_rgba(168,85,247,0.8),0_0_20px_rgba(236,72,153,0.6)]" : "border-purple-500/30 bg-gradient-to-br from-slate-900 to-purple-950 text-purple-200 shadow-[0_0_20px_rgba(168,85,247,0.2)] hover:scale-105 hover:border-purple-400/60 hover:text-white"}
                `,
                                        children: [
                                            currentView === view.id && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent animate-pulse"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/Navigation.tsx",
                                                lineNumber: 63,
                                                columnNumber: 45
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "relative flex items-center gap-2",
                                                style: {
                                                    fontWeight: 700
                                                },
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-lg sm:text-xl",
                                                        children: view.icon
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/components/Navigation.tsx",
                                                        lineNumber: 65,
                                                        columnNumber: 19
                                                    }, this),
                                                    view.label
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/components/Navigation.tsx",
                                                lineNumber: 64,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, view.id, true, {
                                        fileName: "[project]/src/app/components/Navigation.tsx",
                                        lineNumber: 52,
                                        columnNumber: 15
                                    }, this)),
                                supergameActive && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: ()=>onViewChange("supergame"),
                                    className: "rounded-xl border-2 border-pink-400/70 bg-gradient-to-r from-pink-600 to-cyan-600 px-4 py-3 text-sm text-white shadow-[0_0_30px_rgba(236,72,153,0.7)] sm:px-6 sm:py-4 sm:text-base",
                                    style: {
                                        fontWeight: 800
                                    },
                                    children: "Суперигра"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/Navigation.tsx",
                                    lineNumber: 71,
                                    columnNumber: 15
                                }, this),
                                onLeave && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                    onClick: onLeave,
                                    disabled: busy,
                                    className: "rounded-xl border-2 border-slate-500/40 bg-slate-950/60 px-4 py-3 text-sm text-slate-300 transition-all hover:border-slate-300/60 hover:text-white sm:px-5 sm:py-4 sm:text-base",
                                    style: {
                                        fontWeight: 700
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "inline-flex items-center justify-center gap-2",
                                        children: [
                                            busy && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/Navigation.tsx",
                                                lineNumber: 87,
                                                columnNumber: 28
                                            }, this),
                                            "Выйти"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/Navigation.tsx",
                                        lineNumber: 86,
                                        columnNumber: 17
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/Navigation.tsx",
                                    lineNumber: 80,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/Navigation.tsx",
                            lineNumber: 50,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/components/Navigation.tsx",
                    lineNumber: 37,
                    columnNumber: 9
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/components/Navigation.tsx",
                lineNumber: 36,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/Navigation.tsx",
        lineNumber: 34,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/components/LetterTile.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "LetterTile",
    ()=>LetterTile
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function LetterTile({ letter, revealed, isSpace }) {
    if (isSpace) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "h-14 w-2 sm:h-20 sm:w-3 lg:h-24 lg:w-4"
        }, void 0, false, {
            fileName: "[project]/src/app/components/LetterTile.tsx",
            lineNumber: 9,
            columnNumber: 12
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative group",
        children: [
            revealed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-br from-amber-400 via-yellow-400 to-amber-500 rounded-xl blur-2xl opacity-60 animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/LetterTile.tsx",
                        lineNumber: 16,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -inset-1 bg-gradient-to-br from-amber-300 via-yellow-300 to-amber-400 rounded-xl blur-xl opacity-40"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/LetterTile.tsx",
                        lineNumber: 17,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `
        relative w-9 h-14 sm:w-12 sm:h-20 lg:w-16 lg:h-24 rounded-lg sm:rounded-xl flex items-center justify-center transition-all duration-700
        ${revealed ? 'bg-gradient-to-br from-amber-400 via-yellow-300 to-amber-500 shadow-[0_0_60px_rgba(251,191,36,0.8),0_0_30px_rgba(251,191,36,0.6),inset_0_2px_20px_rgba(255,255,255,0.3)] border-2 sm:border-4 border-amber-200/50' : 'bg-gradient-to-br from-slate-800 via-slate-900 to-slate-800 shadow-[inset_0_2px_8px_rgba(0,0,0,0.8),0_4px_20px_rgba(0,0,0,0.5)] border-2 sm:border-4 border-slate-700/50'}
      `,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `absolute inset-0 rounded-xl ${revealed ? 'bg-gradient-to-b from-white/20 to-transparent' : 'bg-gradient-to-b from-slate-700/30 to-transparent'}`
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/LetterTile.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                        className: `
          relative transition-all duration-700 uppercase z-10
          ${revealed ? 'text-slate-900 text-3xl sm:text-4xl lg:text-5xl scale-100 opacity-100 drop-shadow-[0_2px_4px_rgba(255,255,255,0.5)]' : 'text-transparent text-3xl sm:text-4xl lg:text-5xl scale-0 opacity-0'}
        `,
                        style: {
                            fontWeight: 900,
                            letterSpacing: 0
                        },
                        children: letter
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/LetterTile.tsx",
                        lineNumber: 30,
                        columnNumber: 9
                    }, this),
                    !revealed && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 flex items-center justify-center",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "h-1 w-5 rounded-full bg-slate-600 sm:w-8"
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/LetterTile.tsx",
                            lineNumber: 42,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/LetterTile.tsx",
                        lineNumber: 41,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/LetterTile.tsx",
                lineNumber: 21,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/LetterTile.tsx",
        lineNumber: 13,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/components/PhraseBoard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PhraseBoard",
    ()=>PhraseBoard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$LetterTile$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/LetterTile.tsx [app-ssr] (ecmascript)");
;
;
function PhraseBoard({ phrase, revealedLetters, title }) {
    const words = phrase.toUpperCase().split(' ');
    const uniqueLetters = Array.from(new Set(phrase.toUpperCase().replace(/[^А-ЯЁA-Z]/g, '').split('')));
    const revealedCount = uniqueLetters.filter((l)=>revealedLetters.has(l)).length;
    const progress = uniqueLetters.length > 0 ? revealedCount / uniqueLetters.length * 100 : 0;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -top-12 left-1/4 h-12 w-1 bg-gradient-to-b from-amber-400/60 to-transparent blur-sm sm:-top-20 sm:h-20"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 18,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -top-12 right-1/4 h-12 w-1 bg-gradient-to-b from-purple-400/60 to-transparent blur-sm sm:-top-20 sm:h-20"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 19,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -top-14 left-1/2 h-14 w-2 -translate-x-1/2 bg-gradient-to-b from-pink-400/70 to-transparent blur-sm sm:-top-24 sm:h-24"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 20,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-r from-purple-500/40 via-pink-500/40 to-amber-500/40 rounded-3xl blur-3xl animate-pulse"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 23,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute inset-0 bg-gradient-to-b from-transparent via-purple-500/20 to-transparent rounded-3xl blur-2xl"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 24,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative rounded-3xl border-2 border-purple-400/40 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-5 shadow-[0_0_80px_rgba(168,85,247,0.6),0_0_40px_rgba(236,72,153,0.4),inset_0_2px_40px_rgba(168,85,247,0.1)] sm:border-4 sm:p-8 lg:p-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-32 bg-gradient-to-b from-white/5 to-transparent rounded-t-3xl"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PhraseBoard.tsx",
                        lineNumber: 28,
                        columnNumber: 9
                    }, this),
                    title && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mb-6 text-center sm:mb-8 lg:mb-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "inline-block relative",
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "absolute inset-0 bg-gradient-to-r from-amber-400/40 via-purple-400/40 to-pink-400/40 blur-xl"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                    lineNumber: 33,
                                    columnNumber: 15
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "relative bg-gradient-to-r from-amber-300 via-purple-300 to-pink-300 bg-clip-text text-xl uppercase tracking-widest text-transparent sm:text-2xl lg:text-3xl",
                                    style: {
                                        fontWeight: 800
                                    },
                                    children: title
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                    lineNumber: 34,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/components/PhraseBoard.tsx",
                            lineNumber: 32,
                            columnNumber: 13
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PhraseBoard.tsx",
                        lineNumber: 31,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative overflow-x-auto rounded-2xl border-2 border-purple-500/20 bg-gradient-to-br from-black/40 via-purple-950/30 to-black/40 p-4 shadow-[inset_0_4px_30px_rgba(0,0,0,0.6)] sm:p-7 lg:p-10",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "flex min-w-0 flex-col items-center gap-3 sm:gap-5 lg:gap-6",
                            children: words.map((word, wordIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex max-w-full flex-wrap justify-center gap-1.5 sm:gap-2 lg:gap-3",
                                    children: word.split('').map((letter, letterIndex)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$LetterTile$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["LetterTile"], {
                                            letter: letter,
                                            revealed: revealedLetters.has(letter)
                                        }, `${wordIndex}-${letterIndex}`, false, {
                                            fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                            lineNumber: 47,
                                            columnNumber: 19
                                        }, this))
                                }, wordIndex, false, {
                                    fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                    lineNumber: 45,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/components/PhraseBoard.tsx",
                            lineNumber: 43,
                            columnNumber: 11
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PhraseBoard.tsx",
                        lineNumber: 42,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mt-6 sm:mt-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "flex items-center justify-between mb-3",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-purple-300 uppercase tracking-wider",
                                        style: {
                                            fontWeight: 600
                                        },
                                        children: "Прогресс"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                        lineNumber: 61,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "text-lg text-amber-300 sm:text-xl",
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: [
                                            Math.round(progress),
                                            "%"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                        lineNumber: 62,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                lineNumber: 60,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative h-3 bg-slate-800 rounded-full overflow-hidden border-2 border-slate-700",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "h-full bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 shadow-[0_0_20px_rgba(251,191,36,0.6)] transition-all duration-1000 relative",
                                    style: {
                                        width: `${progress}%`
                                    },
                                    children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-white/30 to-transparent animate-pulse"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                        lineNumber: 69,
                                        columnNumber: 15
                                    }, this)
                                }, void 0, false, {
                                    fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                    lineNumber: 65,
                                    columnNumber: 13
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/PhraseBoard.tsx",
                        lineNumber: 59,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 26,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -top-2 -left-2 h-12 w-12 rounded-full bg-gradient-to-br from-purple-400/60 to-transparent blur-2xl sm:h-20 sm:w-20"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 76,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -top-2 -right-2 h-12 w-12 rounded-full bg-gradient-to-bl from-pink-400/60 to-transparent blur-2xl sm:h-20 sm:w-20"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 77,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -bottom-2 -left-2 h-12 w-12 rounded-full bg-gradient-to-tr from-amber-400/60 to-transparent blur-2xl sm:h-20 sm:w-20"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 78,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "absolute -bottom-2 -right-2 h-12 w-12 rounded-full bg-gradient-to-tl from-cyan-400/60 to-transparent blur-2xl sm:h-20 sm:w-20"
            }, void 0, false, {
                fileName: "[project]/src/app/components/PhraseBoard.tsx",
                lineNumber: 79,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/PhraseBoard.tsx",
        lineNumber: 16,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/components/PlayerCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "PlayerCard",
    ()=>PlayerCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function PlayerCard({ name, rank, points, sales, salesAmount = 0, openedLetters = 0, isTopPlayer }) {
    const rankColors = [
        {
            bg: "from-amber-400 via-yellow-300 to-amber-500",
            border: "border-amber-300",
            glow: "rgba(251,191,36,0.8)"
        },
        {
            bg: "from-slate-300 via-gray-200 to-slate-400",
            border: "border-slate-300",
            glow: "rgba(203,213,225,0.6)"
        },
        {
            bg: "from-orange-600 via-amber-700 to-orange-800",
            border: "border-orange-500",
            glow: "rgba(234,88,12,0.6)"
        },
        {
            bg: "from-purple-500 via-violet-500 to-purple-600",
            border: "border-purple-400",
            glow: "rgba(168,85,247,0.5)"
        }
    ];
    const rankStyle = rankColors[Math.min(rank - 1, rankColors.length - 1)];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative group",
        children: [
            isTopPlayer && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-br from-amber-400/40 via-yellow-400/40 to-amber-500/40 rounded-3xl blur-3xl group-hover:blur-[60px] transition-all duration-500 animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                        lineNumber: 26,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute -inset-2 bg-gradient-to-r from-amber-400/30 via-yellow-300/30 to-amber-500/30 rounded-3xl blur-2xl opacity-60"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                        lineNumber: 27,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `relative overflow-hidden rounded-2xl border-2 transition-all duration-500 group-hover:scale-[1.02] sm:rounded-3xl sm:border-4 ${isTopPlayer ? "bg-gradient-to-br from-slate-950 via-amber-950 to-slate-950 border-amber-400/60 shadow-[0_0_80px_rgba(251,191,36,0.6),0_0_40px_rgba(251,191,36,0.4),inset_0_2px_40px_rgba(251,191,36,0.1)]" : "bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 border-purple-500/40 shadow-[0_0_40px_rgba(168,85,247,0.3),inset_0_2px_20px_rgba(168,85,247,0.05)]"}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `absolute inset-0 bg-gradient-to-br ${isTopPlayer ? "from-amber-400/10 via-transparent to-purple-500/10" : "from-purple-500/10 via-transparent to-cyan-500/10"} opacity-50`
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                        lineNumber: 38,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 left-0 right-0 h-1/3 bg-gradient-to-b from-white/5 to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                        lineNumber: 39,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative p-5 sm:p-6 lg:p-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `absolute -right-2 -top-2 z-10 flex h-14 w-14 items-center justify-center rounded-full border-2 bg-gradient-to-br ${rankStyle.bg} ${rankStyle.border} sm:-right-4 sm:-top-4 sm:h-16 sm:w-16 sm:border-4 lg:h-20 lg:w-20`,
                                style: {
                                    boxShadow: `0 0 40px ${rankStyle.glow}, 0 0 20px ${rankStyle.glow}, inset 0 2px 10px rgba(255,255,255,0.3)`
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-full"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 46,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                        className: "relative text-lg drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)] sm:text-xl lg:text-2xl",
                                        style: {
                                            fontWeight: 900
                                        },
                                        children: rank === 1 ? "♛" : `#${rank}`
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 47,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                lineNumber: 42,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-5 pr-10 sm:mb-6 sm:pr-12",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                        className: `mb-2 text-xl sm:text-2xl ${isTopPlayer ? "bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent" : "text-white"}`,
                                        style: {
                                            fontWeight: 800
                                        },
                                        children: name
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 53,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex items-center gap-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: `w-2 h-2 rounded-full ${isTopPlayer ? "bg-amber-400" : "bg-purple-400"} shadow-[0_0_8px_currentColor] animate-pulse`
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                                lineNumber: 57,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: `text-sm uppercase tracking-wider ${isTopPlayer ? "text-amber-300" : "text-purple-300"}`,
                                                style: {
                                                    fontWeight: 600
                                                },
                                                children: "Игрок"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                                lineNumber: 58,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 56,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                lineNumber: 52,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `mb-5 rounded-2xl border-2 p-4 sm:mb-6 sm:p-5 lg:p-6 ${isTopPlayer ? "bg-gradient-to-br from-amber-500/20 to-yellow-600/20 border-amber-400/40" : "bg-gradient-to-br from-purple-500/20 to-indigo-600/20 border-purple-400/40"}`,
                                style: {
                                    boxShadow: isTopPlayer ? "0 0 30px rgba(251,191,36,0.3), inset 0 2px 20px rgba(251,191,36,0.1)" : "0 0 20px rgba(168,85,247,0.2), inset 0 2px 20px rgba(168,85,247,0.05)"
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: `text-xs uppercase tracking-widest mb-2 ${isTopPlayer ? "text-amber-300" : "text-purple-300"}`,
                                        style: {
                                            fontWeight: 600
                                        },
                                        children: "Очки"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 68,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `text-4xl sm:text-5xl lg:text-6xl ${isTopPlayer ? "bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent" : "text-purple-200"}`,
                                        style: {
                                            fontWeight: 900
                                        },
                                        children: points
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 71,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                lineNumber: 64,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "grid grid-cols-2 gap-3 sm:gap-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-xl border-2 border-cyan-400/40 bg-gradient-to-br from-cyan-500/20 to-blue-600/20 p-3 shadow-[0_0_20px_rgba(34,211,238,0.2),inset_0_2px_10px_rgba(34,211,238,0.1)] sm:p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-2 text-3xl text-cyan-300 sm:text-4xl",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: sales
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                                lineNumber: 78,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-cyan-200 uppercase tracking-wide",
                                                style: {
                                                    fontWeight: 600
                                                },
                                                children: "продаж"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                                lineNumber: 81,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-[11px] text-cyan-100/75 mt-1",
                                                children: [
                                                    salesAmount.toLocaleString("ru-RU"),
                                                    " ₽"
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                                lineNumber: 84,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 77,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-xl border-2 border-pink-400/40 bg-gradient-to-br from-pink-500/20 to-rose-600/20 p-3 shadow-[0_0_20px_rgba(236,72,153,0.2),inset_0_2px_10px_rgba(236,72,153,0.1)] sm:p-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-2 text-3xl text-pink-300 sm:text-4xl",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: openedLetters
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                                lineNumber: 87,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xs text-pink-200 uppercase tracking-wide",
                                                style: {
                                                    fontWeight: 600
                                                },
                                                children: "Открыто букв"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                                lineNumber: 90,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                                        lineNumber: 86,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/PlayerCard.tsx",
                                lineNumber: 76,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                        lineNumber: 41,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.02] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500",
                        style: {
                            transform: "translateX(-100%) rotate(45deg)"
                        }
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/PlayerCard.tsx",
                        lineNumber: 97,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/PlayerCard.tsx",
                lineNumber: 31,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/PlayerCard.tsx",
        lineNumber: 23,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/components/StatCard.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "StatCard",
    ()=>StatCard
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
;
function StatCard({ title, value, subtitle, icon, color = 'purple' }) {
    const colorClasses = {
        gold: {
            bg: 'from-slate-950 via-amber-950 to-slate-950',
            border: 'border-amber-400/60',
            glow: '0_0_40px_rgba(251,191,36,0.5),0_0_20px_rgba(251,191,36,0.3),inset_0_2px_20px_rgba(251,191,36,0.08)',
            text: 'from-amber-200 via-yellow-100 to-amber-200',
            iconBg: 'from-amber-400 to-yellow-500',
            subtitleColor: 'text-amber-400/70'
        },
        purple: {
            bg: 'from-slate-950 via-purple-950 to-slate-950',
            border: 'border-purple-400/60',
            glow: '0_0_40px_rgba(168,85,247,0.5),0_0_20px_rgba(168,85,247,0.3),inset_0_2px_20px_rgba(168,85,247,0.08)',
            text: 'from-purple-200 via-violet-100 to-purple-200',
            iconBg: 'from-purple-500 to-indigo-600',
            subtitleColor: 'text-purple-400/70'
        },
        cyan: {
            bg: 'from-slate-950 via-cyan-950 to-slate-950',
            border: 'border-cyan-400/60',
            glow: '0_0_40px_rgba(34,211,238,0.5),0_0_20px_rgba(34,211,238,0.3),inset_0_2px_20px_rgba(34,211,238,0.08)',
            text: 'from-cyan-200 via-sky-100 to-cyan-200',
            iconBg: 'from-cyan-400 to-blue-500',
            subtitleColor: 'text-cyan-400/70'
        },
        pink: {
            bg: 'from-slate-950 via-pink-950 to-slate-950',
            border: 'border-pink-400/60',
            glow: '0_0_40px_rgba(236,72,153,0.5),0_0_20px_rgba(236,72,153,0.3),inset_0_2px_20px_rgba(236,72,153,0.08)',
            text: 'from-pink-200 via-rose-100 to-pink-200',
            iconBg: 'from-pink-500 to-rose-600',
            subtitleColor: 'text-pink-400/70'
        }
    };
    const style = colorClasses[color];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative group",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute inset-0 bg-gradient-to-br ${style.bg} rounded-2xl blur-xl opacity-50 group-hover:opacity-70 transition-opacity duration-300`
            }, void 0, false, {
                fileName: "[project]/src/app/components/StatCard.tsx",
                lineNumber: 49,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `
        relative rounded-2xl border-2 bg-gradient-to-br ${style.bg} ${style.border} p-5 sm:border-3 sm:p-6 lg:p-7
        hover:scale-105 transition-all duration-300 overflow-hidden
      `,
                style: {
                    boxShadow: style.glow
                },
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute top-0 left-0 right-0 h-1/2 bg-gradient-to-b from-white/5 to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/app/components/StatCard.tsx",
                        lineNumber: 55,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-4 flex items-start justify-between sm:mb-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-xs text-gray-300 uppercase tracking-widest pr-2 leading-relaxed",
                                        style: {
                                            fontWeight: 600
                                        },
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/components/StatCard.tsx",
                                        lineNumber: 59,
                                        columnNumber: 13
                                    }, this),
                                    icon && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `relative flex h-10 w-10 flex-shrink-0 items-center justify-center overflow-hidden rounded-xl border-2 border-white/20 bg-gradient-to-br ${style.iconBg} sm:h-12 sm:w-12`,
                                        style: {
                                            boxShadow: '0 0 20px rgba(255,255,255,0.1)'
                                        },
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "absolute inset-0 bg-gradient-to-b from-white/30 to-transparent rounded-xl"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/StatCard.tsx",
                                                lineNumber: 63,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "relative text-xl drop-shadow-lg sm:text-2xl",
                                                children: icon
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/components/StatCard.tsx",
                                                lineNumber: 64,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/components/StatCard.tsx",
                                        lineNumber: 61,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/components/StatCard.tsx",
                                lineNumber: 58,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `mb-3 bg-gradient-to-r ${style.text} bg-clip-text text-3xl text-transparent sm:text-4xl lg:text-5xl`,
                                style: {
                                    fontWeight: 900,
                                    letterSpacing: 0
                                },
                                children: value
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/StatCard.tsx",
                                lineNumber: 69,
                                columnNumber: 11
                            }, this),
                            subtitle && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: `text-xs uppercase tracking-wide ${style.subtitleColor}`,
                                style: {
                                    fontWeight: 600
                                },
                                children: subtitle
                            }, void 0, false, {
                                fileName: "[project]/src/app/components/StatCard.tsx",
                                lineNumber: 75,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/components/StatCard.tsx",
                        lineNumber: 57,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/components/StatCard.tsx",
                lineNumber: 51,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/components/StatCard.tsx",
        lineNumber: 48,
        columnNumber: 5
    }, this);
}
}),
"[project]/src/app/GameClient.tsx [app-ssr] (ecmascript)", ((__turbopack_context__) => {
"use strict";

__turbopack_context__.s([
    "GameClient",
    ()=>GameClient
]);
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react-jsx-dev-runtime.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/styled-jsx/style.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/node_modules/next/dist/server/route-modules/app-page/vendored/ssr/react.js [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ActivityFeed$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/ActivityFeed.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$GameWheel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/GameWheel.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/Navigation.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PhraseBoard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/PhraseBoard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PlayerCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/PlayerCard.tsx [app-ssr] (ecmascript)");
var __TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__ = __turbopack_context__.i("[project]/src/app/components/StatCard.tsx [app-ssr] (ecmascript)");
"use client";
;
;
;
;
;
;
;
;
;
const inputClass = "w-full min-w-0 rounded-xl border-2 border-purple-400/30 bg-indigo-950/60 px-4 py-3 text-white placeholder:text-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-400";
const panelClass = "rounded-2xl border-2 border-purple-400/30 bg-gradient-to-br from-indigo-900/40 to-purple-900/40 p-5 shadow-[0_0_20px_rgba(168,85,247,0.2)] sm:p-7";
function GameClient({ initialSnapshot }) {
    const [snapshot, setSnapshot] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(initialSnapshot);
    const [currentView, setCurrentView] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("dashboard");
    const [mode, setMode] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("create");
    const [busy, setBusy] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [message, setMessage] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])("");
    const [spinning, setSpinning] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [wheelResult, setWheelResult] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [celebrating, setCelebrating] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(false);
    const [feedback, setFeedback] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const feedbackTimerRef = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useRef"])(null);
    const [now, setNow] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])(null);
    const [forms, setForms] = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useState"])({
        title: "Поле Чудес · отдел продаж",
        password: "",
        code: "",
        playerName: "",
        newPlayerName: "",
        playerId: initialSnapshot?.players[0]?.id ?? "",
        saleAmount: "5000",
        pointsDecrease: "20",
        activePhrase: "Как называется сценическое искусство, где история рассказывается танцем?",
        activeAnswer: "БАЛЕТ ЭТО ИСКУССТВО",
        futurePhrase: "Что сильнее всего помогает клиенту поверить в продукт?",
        futureAnswer: "КЛИЕНТ ВЕРИТ ТОМУ КТО ВЕРИТ В ПРОДУКТ",
        seasonTitle: "Новый сезон",
        superPhrase: "Финальная установка сезона",
        superAnswer: "ТАНЦУЙ КАК БУДТО НИКТО НЕ СМОТРИТ",
        rewardLabel: "500 ₽ на Wildberries",
        rewardDescription: "Сертификат маркетплейса",
        rewardPoints: "150",
        rewardRub: "500",
        rewardLimitRub: String(initialSnapshot?.room.rewardLimitRub ?? 2000),
        phraseAnswer: "",
        selectedLetter: ""
    });
    const isManager = snapshot?.session.role === "MANAGER";
    const revealedLetters = (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useMemo"])(()=>new Set(snapshot?.phrase?.revealedLetters ?? []), [
        snapshot?.phrase?.revealedLetters
    ]);
    const activePlayer = snapshot?.players.find((player)=>player.id === snapshot.session.membershipId);
    const playerPoints = activePlayer?.points ?? snapshot?.session.points ?? 0;
    const availableSpins = activePlayer?.availableSpins ?? snapshot?.session.availableSpins ?? 0;
    const rewardRubUsed = activePlayer?.totalRewardRub ?? snapshot?.session.totalRewardRub ?? 0;
    const rewardLimit = Math.floor((snapshot?.room.rewardLimitRub ?? 2000) * (activePlayer?.rewardMultiplier ?? 1));
    const phraseTimer = formatCountdown(snapshot?.phraseDeadline, now);
    const supergameTimer = formatCountdown(snapshot?.season?.supergameEndsAt, now);
    (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["useEffect"])(()=>{
        const initialTimer = window.setTimeout(()=>setNow(Date.now()), 0);
        const timer = window.setInterval(()=>setNow(Date.now()), 1000);
        return ()=>{
            window.clearTimeout(initialTimer);
            window.clearInterval(timer);
            if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
        };
    }, []);
    function setField(name, value) {
        setForms((prev)=>({
                ...prev,
                [name]: value
            }));
    }
    async function post(url, body) {
        const response = await fetch(url, {
            method: "POST",
            headers: body ? {
                "Content-Type": "application/json"
            } : undefined,
            body: body ? JSON.stringify(body) : undefined
        });
        const data = await response.json();
        if (!response.ok) throw new Error(data.error || "Ошибка запроса");
        return data;
    }
    async function handleRoomSubmit(event) {
        event.preventDefault();
        setBusy(true);
        setMessage("");
        try {
            const payload = mode === "create" ? {
                title: forms.title,
                password: forms.password
            } : mode === "manager" ? {
                code: forms.code,
                password: forms.password
            } : {
                code: forms.code,
                playerName: forms.playerName
            };
            const endpoint = mode === "create" ? "/api/rooms" : mode === "manager" ? "/api/rooms/manager" : "/api/rooms/join";
            const data = await post(endpoint, payload);
            setSnapshot(data.snapshot);
            setForms((prev)=>({
                    ...prev,
                    playerId: data.snapshot.players[0]?.id ?? "",
                    rewardLimitRub: String(data.snapshot.room.rewardLimitRub)
                }));
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Не удалось войти");
        } finally{
            setBusy(false);
        }
    }
    async function handleLeave() {
        setBusy(true);
        try {
            await post("/api/session/leave");
            setSnapshot(null);
            setCurrentView("dashboard");
            setWheelResult(null);
        } finally{
            setBusy(false);
        }
    }
    async function refresh(nextSnapshot) {
        if (nextSnapshot) {
            setSnapshot(nextSnapshot);
            return;
        }
        const response = await fetch("/api/snapshot");
        if (response.ok) {
            const data = await response.json();
            setSnapshot(data.snapshot);
        }
    }
    async function handleSpin() {
        setBusy(true);
        setWheelResult(null);
        setMessage("");
        try {
            const data = await post("/api/game/spin");
            setWheelResult(data.result);
            setSpinning(true);
            window.setTimeout(()=>{
                setSpinning(false);
                refresh(data.snapshot);
                setBusy(false);
                if (data.result.kind === "OPEN_LETTER") {
                    if (data.result.completed) {
                        celebrate("Загадка открыта полностью. +50 очков, запускаем следующую загадку.");
                    } else {
                        setMessage(data.result.openedLetter ? `Сектор +1 буква: открыта «${data.result.openedLetter}». Игрок получает еще одну прокрутку.` : "Сектор +1 буква: новых букв для открытия нет, но право на еще одну прокрутку сохранено.");
                    }
                }
                if (data.result.kind === "EMPTY") {
                    setMessage(`Выпало «Пусто». Начислено ${data.result.score ?? 20} базовых очков за прокрутку.`);
                }
            }, 4300);
        } catch (error) {
            setSpinning(false);
            setBusy(false);
            const errorMessage = error instanceof Error ? error.message : "Прокрутка недоступна";
            setMessage(errorMessage === "SUPERGAME_DECLINED" ? "Вы отказались от суперигры, поэтому прокрутки в текущем сезоне недоступны." : errorMessage);
        }
    }
    async function handlePhraseGuess() {
        if (!wheelResult || !forms.phraseAnswer.trim()) return;
        setBusy(true);
        setMessage("");
        try {
            const data = await post("/api/game/phrase", {
                spinId: wheelResult.spinId,
                answer: forms.phraseAnswer
            });
            setSnapshot(data.snapshot);
            setWheelResult(null);
            setField("phraseAnswer", "");
            if (data.result.correct) {
                celebrate(`Верно! Загадка названа целиком, начислено ${data.result.pointsAwarded} очков.`);
            } else {
                triggerFeedback({
                    kind: "phrase-wrong",
                    title: "Ответ не принят",
                    detail: "Зал замирает, прожектор гаснет. Очки за попытку не начислены."
                });
                setMessage("Не угадал. За эту прокрутку начислено 0 очков.");
            }
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Ответ не принят");
        } finally{
            setBusy(false);
        }
    }
    async function handleLetterGuess() {
        if (!wheelResult || !forms.selectedLetter.trim()) return;
        setBusy(true);
        setMessage("");
        try {
            const data = await post("/api/game/letter", {
                spinId: wheelResult.spinId,
                letter: forms.selectedLetter
            });
            setSnapshot(data.snapshot);
            setWheelResult(null);
            setField("selectedLetter", "");
            setField("phraseAnswer", "");
            if (data.result.completed) {
                celebrate(`Открыта последняя буква. Загадка собрана полностью, начислено ${data.result.pointsAwarded + 50} очков.`);
            } else if (data.result.matches > 0) {
                triggerFeedback({
                    kind: "letter-correct",
                    title: `Буква «${data.result.letter}» открыта`,
                    detail: `Совпадений: ${data.result.matches}. Начислено ${data.result.pointsAwarded} очков.`
                });
                setMessage(`Открыта буква «${data.result.letter}»: ${data.result.matches} совпад., начислено ${data.result.pointsAwarded} очков.`);
            } else {
                triggerFeedback({
                    kind: "letter-wrong",
                    title: `Буквы «${data.result.letter}» нет`,
                    detail: "Табло качнулось красным светом. За эту попытку 0 очков."
                });
                setMessage(`Буквы «${data.result.letter}» нет. За эту прокрутку начислено 0 очков.`);
            }
        } catch (error) {
            const errorMessage = error instanceof Error ? error.message : "Буква не принята";
            if (errorMessage === "LETTER_ALREADY_OPEN") {
                triggerFeedback({
                    kind: "letter-repeat",
                    title: "Буква уже открыта",
                    detail: "Эта буква уже светится на табло. Выберите другую букву для текущего хода."
                });
                setMessage("Эта буква уже открыта. Попробуйте другую букву.");
                setBusy(false);
                return;
            }
            setMessage(errorMessage);
        } finally{
            setBusy(false);
        }
    }
    async function managerAction(body) {
        setBusy(true);
        setMessage("");
        try {
            const data = await post("/api/manager", body);
            setSnapshot(data.snapshot);
            setMessage("Сохранено");
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Действие не выполнено");
        } finally{
            setBusy(false);
        }
    }
    async function claimReward(rewardId) {
        setBusy(true);
        setMessage("");
        try {
            const data = await post("/api/rewards/claim", {
                rewardId
            });
            setSnapshot(data.snapshot);
            setMessage("Приз добавлен в «Мои призы».");
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Приз недоступен");
        } finally{
            setBusy(false);
        }
    }
    async function voteSupergame(vote) {
        setBusy(true);
        setMessage("");
        try {
            const data = await post("/api/supergame/vote", {
                vote
            });
            setSnapshot(data.snapshot);
            setMessage(vote === "ACCEPTED" ? "Голос принят: участвуете в суперигре." : "Голос принят: призы можно забрать без суперигры.");
        } catch (error) {
            setMessage(error instanceof Error ? error.message : "Голос не принят");
        } finally{
            setBusy(false);
        }
    }
    function celebrate(text) {
        setMessage(text);
        setCelebrating(true);
        void __turbopack_context__.A("[project]/node_modules/canvas-confetti/dist/confetti.module.mjs [app-ssr] (ecmascript, async loader)").then(({ default: confetti })=>{
            confetti({
                particleCount: 180,
                spread: 80,
                origin: {
                    y: 0.72
                },
                colors: [
                    "#fbbf24",
                    "#ec4899",
                    "#a855f7",
                    "#22d3ee"
                ]
            });
            window.setTimeout(()=>confetti({
                    particleCount: 120,
                    spread: 120,
                    origin: {
                        y: 0.2
                    }
                }), 260);
        });
        window.setTimeout(()=>setCelebrating(false), 2800);
    }
    function triggerFeedback(nextFeedback) {
        if (feedbackTimerRef.current) window.clearTimeout(feedbackTimerRef.current);
        setFeedback(nextFeedback);
        feedbackTimerRef.current = window.setTimeout(()=>{
            setFeedback(null);
            feedbackTimerRef.current = null;
        }, 10000);
    }
    function dismissFeedback() {
        if (feedbackTimerRef.current) {
            window.clearTimeout(feedbackTimerRef.current);
            feedbackTimerRef.current = null;
        }
        setFeedback(null);
    }
    if (!snapshot) {
        return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Shell, {
            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mb-10 text-center sm:mb-12",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-3xl"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 363,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative mb-4 text-5xl drop-shadow-[0_0_30px_rgba(251,191,36,0.8)] sm:mb-5 sm:text-6xl",
                                children: "★"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 364,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h1", {
                                className: "relative mb-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl lg:text-7xl",
                                style: {
                                    fontWeight: 900
                                },
                                children: "Поле Чудес"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 365,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "relative mx-auto max-w-3xl text-base leading-relaxed text-purple-200 sm:text-xl",
                                style: {
                                    fontWeight: 700
                                },
                                children: "Каждый звонок, каждая продажа и каждая смелая попытка приближают к победе. Крути барабан, открывай загадку и забирай свои награды."
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 368,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 362,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid items-start gap-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute inset-0 bg-gradient-to-br from-purple-500/30 via-pink-500/20 to-amber-500/20 rounded-3xl blur-3xl"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 375,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative rounded-3xl border-2 border-purple-400/40 bg-gradient-to-br from-slate-900 via-purple-950 to-slate-900 p-5 shadow-[0_0_80px_rgba(168,85,247,0.45),inset_0_2px_40px_rgba(168,85,247,0.1)] sm:border-4 sm:p-8 lg:p-10",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-6 grid grid-cols-1 gap-2 sm:mb-8 sm:grid-cols-3 sm:gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setMode("create"),
                                                        className: tabClass(mode === "create"),
                                                        children: "Создать"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 378,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setMode("manager"),
                                                        className: tabClass(mode === "manager"),
                                                        children: "Руководитель"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 379,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setMode("player"),
                                                        className: tabClass(mode === "player"),
                                                        children: "Игрок"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 380,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 377,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("form", {
                                                onSubmit: handleRoomSubmit,
                                                className: "space-y-4",
                                                children: [
                                                    mode === "create" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                                label: "Название комнаты",
                                                                value: forms.title,
                                                                onChange: (value)=>setField("title", value)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 386,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                                label: "Пароль комнаты",
                                                                value: forms.password,
                                                                onChange: (value)=>setField("password", value),
                                                                type: "password"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 387,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true) : mode === "manager" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                                label: "Номер комнаты",
                                                                value: forms.code,
                                                                onChange: (value)=>setField("code", value)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 391,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                                label: "Пароль комнаты",
                                                                value: forms.password,
                                                                onChange: (value)=>setField("password", value),
                                                                type: "password"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 392,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Fragment"], {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                                label: "Номер комнаты",
                                                                value: forms.code,
                                                                onChange: (value)=>setField("code", value)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 396,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                                label: "Ваше имя",
                                                                value: forms.playerName,
                                                                onChange: (value)=>setField("playerName", value)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 397,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true),
                                                    message && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-amber-300 text-sm",
                                                        children: message
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 400,
                                                        columnNumber: 31
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        disabled: busy,
                                                        className: "w-full rounded-xl border-2 border-purple-400/60 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 px-6 py-4 text-white shadow-[0_0_40px_rgba(168,85,247,0.55)] transition-all hover:scale-105 disabled:opacity-50 sm:px-8 sm:py-5",
                                                        style: {
                                                            fontWeight: 800
                                                        },
                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                            loading: busy,
                                                            children: mode === "create" ? "Создать игровую комнату" : "Войти в комнату"
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/GameClient.tsx",
                                                            lineNumber: 402,
                                                            columnNumber: 21
                                                        }, this)
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 401,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 383,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 376,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 374,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-6",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LoginInfoCard, {
                                        title: "Вход руководителя",
                                        accent: "№ комнаты + пароль",
                                        icon: "⚙",
                                        color: "cyan",
                                        text: "Руководитель создаёт комнату, добавляет игроков, продажи, загадки, призы и запускает суперигру."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 409,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LoginInfoCard, {
                                        title: "Вход игрока",
                                        accent: "№ комнаты + имя",
                                        icon: "★",
                                        color: "purple",
                                        text: "Игроку не нужен пароль: достаточно номера комнаты и своего имени, чтобы вернуться в игру."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 416,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(LoginInfoCard, {
                                        title: "Совет перед стартом",
                                        accent: "Рискуй вовремя",
                                        icon: "₽",
                                        color: "gold",
                                        text: "Можно открыть букву безопасно или назвать ответ целиком и забрать двойные очки за ход."
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 423,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 408,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 373,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 361,
                columnNumber: 9
            }, this)
        }, void 0, false, {
            fileName: "[project]/src/app/GameClient.tsx",
            lineNumber: 360,
            columnNumber: 7
        }, this);
    }
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Shell, {
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$Navigation$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["Navigation"], {
                currentView: currentView,
                onViewChange: setCurrentView,
                isManager: isManager,
                roomCode: snapshot.room.code,
                seasonTitle: snapshot.season?.title,
                playerName: snapshot.session.name,
                onLeave: handleLeave,
                busy: busy,
                supergameActive: snapshot.season?.supergameActive
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 439,
                columnNumber: 7
            }, this),
            celebrating && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "pointer-events-none fixed inset-x-0 top-24 z-50 flex justify-center px-4 sm:top-28",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-2xl border-2 border-amber-300/70 bg-gradient-to-r from-purple-900 via-pink-900 to-amber-800 px-5 py-4 text-xl text-amber-100 shadow-[0_0_70px_rgba(251,191,36,0.65)] sm:px-8 sm:py-5 sm:text-2xl",
                    style: {
                        fontWeight: 900
                    },
                    children: "Поздравляем!"
                }, void 0, false, {
                    fileName: "[project]/src/app/GameClient.tsx",
                    lineNumber: 453,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 452,
                columnNumber: 9
            }, this),
            feedback && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(FeedbackOverlay, {
                feedback: feedback,
                onClose: dismissFeedback
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 459,
                columnNumber: 20
            }, this),
            message && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl px-4 pt-5 sm:px-6 sm:pt-6",
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "rounded-xl border border-amber-400/40 bg-amber-500/10 px-5 py-3 text-amber-200 shadow-[0_0_25px_rgba(251,191,36,0.25)]",
                    children: message
                }, void 0, false, {
                    fileName: "[project]/src/app/GameClient.tsx",
                    lineNumber: 463,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 462,
                columnNumber: 9
            }, this),
            snapshot.season?.supergameVoting && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SupergameVotePanel, {
                snapshot: snapshot,
                busy: busy,
                onVote: voteSupergame
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 467,
                columnNumber: 44
            }, this),
            currentView === "dashboard" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mb-12 lg:grid-cols-3",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                                title: isManager ? "Игроков в комнате" : "Мои очки",
                                value: isManager ? snapshot.players.length : playerPoints,
                                icon: "★",
                                color: "gold",
                                subtitle: isManager ? "личный рейтинг" : "личный счет"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 472,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                                title: "Доступных прокруток",
                                value: isManager ? snapshot.players.reduce((sum, player)=>sum + player.availableSpins, 0) : availableSpins,
                                icon: "◉",
                                color: "cyan",
                                subtitle: isManager ? "у игроков комнаты" : "можно использовать"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 473,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                                title: snapshot.season?.supergameActive ? "Суперигра" : "Таймер загадки",
                                value: snapshot.season?.supergameActive ? supergameTimer.label : phraseTimer.label,
                                icon: "⏱",
                                color: "pink",
                                subtitle: snapshot.season?.supergameActive ? "72 часа на финал" : "168 часов на загадку"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 474,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 471,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "mb-8 grid gap-6 lg:grid-cols-3 lg:gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "lg:col-span-2",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mb-5 rounded-3xl border-2 border-amber-300/35 bg-gradient-to-br from-amber-500/15 via-purple-900/35 to-pink-500/15 p-4 shadow-[0_0_40px_rgba(251,191,36,0.18)] sm:p-6",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-amber-200 text-sm uppercase tracking-widest mb-2",
                                                style: {
                                                    fontWeight: 900
                                                },
                                                children: snapshot.season?.supergameActive ? "Текст суперзагадки" : "Текст загадки"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 480,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-lg leading-snug text-white sm:text-2xl",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: snapshot.phrase?.question || "Руководитель еще не задал текст загадки"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 483,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 479,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PhraseBoard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PhraseBoard"], {
                                        phrase: snapshot.phrase?.text || "ОТВЕТ НЕ ЗАДАН",
                                        revealedLetters: revealedLetters,
                                        title: snapshot.season?.supergameActive ? "Ответ суперигры" : "Зашифрованный ответ"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 487,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "mt-4 flex flex-col gap-2 rounded-2xl border border-purple-400/30 bg-purple-950/35 px-4 py-4 text-purple-100 sm:flex-row sm:items-center sm:justify-between sm:gap-4 sm:px-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: "uppercase tracking-widest text-sm text-purple-300",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: "Осталось времени"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 489,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `text-xl sm:text-2xl ${phraseTimer.expired ? "text-rose-300" : "text-amber-200"}`,
                                                style: {
                                                    fontWeight: 900
                                                },
                                                children: snapshot.season?.supergameActive ? supergameTimer.label : phraseTimer.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 490,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 488,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 478,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$ActivityFeed$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["ActivityFeed"], {
                                items: snapshot.events
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 495,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 477,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid items-start gap-6 lg:grid-cols-[minmax(0,640px)_1fr] lg:gap-8",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: panelClass,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl text-purple-200 mb-4 uppercase tracking-widest",
                                        style: {
                                            fontWeight: 800
                                        },
                                        children: "Ход игрока"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 500,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$GameWheel$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["GameWheel"], {
                                        spinning: spinning,
                                        result: wheelResult?.sector
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 501,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "text-center",
                                        children: [
                                            !spinning && !wheelResult && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                disabled: busy || availableSpins < 1 || Boolean(isManager),
                                                onClick: handleSpin,
                                                className: "rounded-2xl border-2 border-purple-400/60 bg-gradient-to-r from-purple-600 via-pink-600 to-purple-600 px-6 py-4 text-base text-white transition-all hover:scale-105 disabled:opacity-40 sm:border-4 sm:px-10 sm:py-5 sm:text-xl",
                                                style: {
                                                    fontWeight: 800,
                                                    boxShadow: "0 0 45px rgba(168,85,247,0.7)"
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                    loading: busy,
                                                    children: "Крутить барабан"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                    lineNumber: 505,
                                                    columnNumber: 21
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 504,
                                                columnNumber: 19
                                            }, this),
                                            isManager && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-purple-300 text-sm",
                                                children: "Руководитель управляет игрой, прокрутки выполняют игроки."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 508,
                                                columnNumber: 31
                                            }, this),
                                            spinning && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-purple-300 text-xl uppercase tracking-widest animate-pulse",
                                                style: {
                                                    fontWeight: 700
                                                },
                                                children: "Крутится..."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 509,
                                                columnNumber: 30
                                            }, this),
                                            wheelResult && !spinning && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "space-y-5",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-purple-300 uppercase tracking-widest text-sm mb-1",
                                                                style: {
                                                                    fontWeight: 800
                                                                },
                                                                children: "На барабане"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 513,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl text-transparent sm:text-5xl",
                                                                style: {
                                                                    fontWeight: 900
                                                                },
                                                                children: wheelResult.sector
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 514,
                                                                columnNumber: 23
                                                            }, this),
                                                            (wheelResult.kind === "POINTS" || wheelResult.kind === "MULTIPLIER" || wheelResult.kind === "EMPTY") && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mt-4",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                        className: "bg-gradient-to-r from-yellow-200 via-amber-100 to-yellow-300 bg-clip-text text-5xl text-transparent sm:text-6xl",
                                                                        style: {
                                                                            fontWeight: 900
                                                                        },
                                                                        children: wheelResult.score ?? 0
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                                        lineNumber: 517,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-purple-200 text-sm mt-2",
                                                                        children: scoreBreakdown(wheelResult)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                                        lineNumber: 520,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 516,
                                                                columnNumber: 25
                                                            }, this),
                                                            wheelResult.kind === "OPEN_LETTER" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "mt-4 rounded-2xl border border-cyan-300/30 bg-cyan-500/10 px-5 py-4 text-cyan-100",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        style: {
                                                                            fontWeight: 800
                                                                        },
                                                                        children: wheelResult.openedLetter ? `Открыта буква «${wheelResult.openedLetter}».` : "Новых букв для открытия нет."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                                        lineNumber: 527,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                        className: "text-sm mt-1 text-cyan-100/80",
                                                                        children: "Сектор дает еще одну попытку: можно прокрутить барабан еще раз."
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                                        lineNumber: 530,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 526,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 512,
                                                        columnNumber: 21
                                                    }, this),
                                                    wheelResult.kind === "POINTS" || wheelResult.kind === "MULTIPLIER" ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "mx-auto max-w-md space-y-5",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-purple-200",
                                                                children: [
                                                                    "Можно открыть букву или рискнуть и отгадать загадку целиком. Полный верный ответ загадки принесет ",
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("b", {
                                                                        children: [
                                                                            guessAward(wheelResult),
                                                                            " очков"
                                                                        ]
                                                                    }, void 0, true, {
                                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                                        lineNumber: 537,
                                                                        columnNumber: 125
                                                                    }, this),
                                                                    ", ошибка принесет 0."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 536,
                                                                columnNumber: 25
                                                            }, this),
                                                            wheelResult.kind === "MULTIPLIER" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "rounded-xl border border-cyan-300/25 bg-cyan-500/10 px-4 py-3 text-cyan-100 text-sm",
                                                                children: [
                                                                    "x2 удваивает базовые 20 баллов за прокрутку: 20 × 2 = ",
                                                                    wheelResult.score ?? 40,
                                                                    ". Полная загадка сверху удваивает этот итог."
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 540,
                                                                columnNumber: 27
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "grid grid-cols-1 gap-3 sm:grid-cols-[96px_1fr]",
                                                                children: [
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                        value: forms.selectedLetter,
                                                                        maxLength: 1,
                                                                        onChange: (event)=>setField("selectedLetter", event.target.value.toUpperCase()),
                                                                        className: "h-14 rounded-xl border-2 border-purple-400/40 bg-slate-950/70 text-center text-3xl text-white uppercase outline-none focus:ring-2 focus:ring-purple-400"
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                                        lineNumber: 545,
                                                                        columnNumber: 27
                                                                    }, this),
                                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                        disabled: busy || !forms.selectedLetter.trim(),
                                                                        onClick: handleLetterGuess,
                                                                        className: "rounded-xl bg-gradient-to-r from-purple-600 to-pink-600 px-6 py-4 text-white disabled:opacity-40",
                                                                        style: {
                                                                            fontWeight: 800
                                                                        },
                                                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                                            loading: busy,
                                                                            children: "Открыть букву"
                                                                        }, void 0, false, {
                                                                            fileName: "[project]/src/app/GameClient.tsx",
                                                                            lineNumber: 547,
                                                                            columnNumber: 29
                                                                        }, this)
                                                                    }, void 0, false, {
                                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                                        lineNumber: 546,
                                                                        columnNumber: 27
                                                                    }, this)
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 544,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                                className: "h-px bg-gradient-to-r from-transparent via-purple-300/30 to-transparent"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 550,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                                                                value: forms.phraseAnswer,
                                                                onChange: (event)=>setField("phraseAnswer", event.target.value),
                                                                className: inputClass,
                                                                placeholder: "Ответ целиком"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 551,
                                                                columnNumber: 25
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                                disabled: busy || !forms.phraseAnswer.trim(),
                                                                onClick: handlePhraseGuess,
                                                                className: "w-full px-8 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl disabled:opacity-40",
                                                                style: {
                                                                    fontWeight: 800
                                                                },
                                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                                    loading: busy,
                                                                    children: "Отгадать загадку"
                                                                }, void 0, false, {
                                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                                    lineNumber: 553,
                                                                    columnNumber: 27
                                                                }, this)
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 552,
                                                                columnNumber: 25
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 535,
                                                        columnNumber: 23
                                                    }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                        onClick: ()=>setWheelResult(null),
                                                        className: "px-8 py-4 bg-slate-800 text-slate-200 rounded-xl border border-slate-500/40",
                                                        children: "Продолжить"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 557,
                                                        columnNumber: 23
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 511,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 502,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 499,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: panelClass,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                        className: "text-2xl text-purple-200 mb-5 uppercase tracking-widest",
                                        style: {
                                            fontWeight: 800
                                        },
                                        children: "Лидеры комнаты"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 565,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "space-y-4",
                                        children: [
                                            snapshot.players.slice(0, 5).map((player)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                    className: "flex flex-col gap-3 rounded-xl border border-purple-400/30 bg-slate-950/50 p-4 sm:flex-row sm:items-center sm:justify-between",
                                                    children: [
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            children: [
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-white",
                                                                    style: {
                                                                        fontWeight: 800
                                                                    },
                                                                    children: [
                                                                        "#",
                                                                        player.rank,
                                                                        " ",
                                                                        player.name
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                                    lineNumber: 570,
                                                                    columnNumber: 23
                                                                }, this),
                                                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                    className: "text-purple-300 text-sm",
                                                                    children: [
                                                                        player.sales,
                                                                        " продаж · ",
                                                                        player.salesAmount.toLocaleString("ru-RU"),
                                                                        " ₽ · открыто букв: ",
                                                                        player.openedLetters
                                                                    ]
                                                                }, void 0, true, {
                                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                                    lineNumber: 571,
                                                                    columnNumber: 23
                                                                }, this)
                                                            ]
                                                        }, void 0, true, {
                                                            fileName: "[project]/src/app/GameClient.tsx",
                                                            lineNumber: 569,
                                                            columnNumber: 21
                                                        }, this),
                                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                            className: "text-2xl text-amber-200 sm:text-3xl",
                                                            style: {
                                                                fontWeight: 900
                                                            },
                                                            children: player.points
                                                        }, void 0, false, {
                                                            fileName: "[project]/src/app/GameClient.tsx",
                                                            lineNumber: 573,
                                                            columnNumber: 21
                                                        }, this)
                                                    ]
                                                }, player.id, true, {
                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                    lineNumber: 568,
                                                    columnNumber: 19
                                                }, this)),
                                            snapshot.players.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-purple-300/70",
                                                children: "Игроки появятся после входа или добавления руководителем."
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 576,
                                                columnNumber: 51
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 566,
                                        columnNumber: 15
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 564,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 498,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 470,
                columnNumber: 9
            }, this),
            currentView === "leaderboard" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Leaderboard, {
                snapshot: snapshot
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 583,
                columnNumber: 41
            }, this),
            currentView === "prizes" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Rewards, {
                snapshot: snapshot,
                playerPoints: playerPoints,
                rewardRubUsed: rewardRubUsed,
                rewardLimit: rewardLimit,
                onClaim: claimReward,
                onDelete: (rewardId)=>managerAction({
                        action: "deleteReward",
                        rewardId
                    }),
                busy: busy,
                isManager: Boolean(isManager)
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 585,
                columnNumber: 9
            }, this),
            currentView === "selectedRewards" && isManager && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(SelectedRewards, {
                snapshot: snapshot,
                busy: busy,
                onIssue: (claimId)=>managerAction({
                        action: "issueRewardClaim",
                        claimId
                    })
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 597,
                columnNumber: 9
            }, this),
            currentView === "manager" && isManager && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ManagerPanel, {
                snapshot: snapshot,
                forms: forms,
                setField: setField,
                busy: busy,
                onAction: managerAction
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 600,
                columnNumber: 9
            }, this),
            currentView === "supergame" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Supergame, {
                snapshot: snapshot,
                revealedLetters: revealedLetters,
                timer: supergameTimer.label
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 602,
                columnNumber: 39
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 438,
        columnNumber: 5
    }, this);
}
function Shell({ children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 relative overflow-hidden",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent"
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 610,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed inset-0 bg-[radial-gradient(ellipse_at_bottom_right,_var(--tw-gradient-stops))] from-pink-900/20 via-transparent to-transparent"
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 611,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed top-0 left-0 w-96 h-96 bg-purple-500/10 rounded-full blur-[120px] animate-pulse"
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 612,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "fixed bottom-0 right-0 w-96 h-96 bg-pink-500/10 rounded-full blur-[120px] animate-pulse",
                style: {
                    animationDelay: "1s"
                }
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 613,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative z-10",
                children: children
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 614,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 609,
        columnNumber: 5
    }, this);
}
function Field({ label, value, onChange, type = "text", placeholder }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "block text-sm text-gray-300 mb-2 uppercase tracking-wide",
                style: {
                    fontWeight: 600
                },
                children: label
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 622,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("input", {
                type: type,
                value: value,
                onChange: (event)=>onChange(event.target.value),
                className: inputClass,
                placeholder: placeholder
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 623,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 621,
        columnNumber: 5
    }, this);
}
function ButtonContent({ loading, children }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
        className: "inline-flex items-center justify-center gap-2",
        children: [
            loading && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "h-4 w-4 rounded-full border-2 border-white/40 border-t-white animate-spin",
                "aria-hidden": "true"
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 632,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                children: children
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 637,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 630,
        columnNumber: 5
    }, this);
}
function LoginInfoCard({ title, accent, text, icon, color }) {
    const styles = {
        gold: {
            shell: "from-slate-950 via-amber-950 to-slate-950 border-amber-400/60 shadow-[0_0_45px_rgba(251,191,36,0.35)]",
            glow: "from-amber-500/25 via-yellow-500/10 to-transparent",
            text: "from-amber-200 via-yellow-100 to-amber-200",
            badge: "from-amber-400 to-yellow-500"
        },
        purple: {
            shell: "from-slate-950 via-purple-950 to-slate-950 border-purple-400/60 shadow-[0_0_45px_rgba(168,85,247,0.35)]",
            glow: "from-purple-500/25 via-pink-500/10 to-transparent",
            text: "from-purple-200 via-violet-100 to-purple-200",
            badge: "from-purple-500 to-pink-600"
        },
        cyan: {
            shell: "from-slate-950 via-cyan-950 to-slate-950 border-cyan-400/60 shadow-[0_0_45px_rgba(34,211,238,0.35)]",
            glow: "from-cyan-500/25 via-blue-500/10 to-transparent",
            text: "from-cyan-200 via-sky-100 to-cyan-200",
            badge: "from-cyan-400 to-blue-500"
        }
    }[color];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "relative overflow-hidden rounded-3xl",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `absolute inset-0 bg-gradient-to-br ${styles.glow} blur-2xl`
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 666,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `relative rounded-3xl border-2 bg-gradient-to-br ${styles.shell} p-5 sm:p-6`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-x-0 top-0 h-1/2 bg-gradient-to-b from-white/7 to-transparent"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 668,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative flex items-start gap-4 sm:gap-5",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${styles.badge} border-2 border-white/20 text-2xl shadow-[0_0_25px_rgba(255,255,255,0.15)] sm:h-14 sm:w-14 sm:text-3xl`,
                                children: icon
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 670,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm uppercase tracking-widest text-gray-300 mb-2",
                                        style: {
                                            fontWeight: 800
                                        },
                                        children: title
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 674,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: `mb-3 bg-gradient-to-r ${styles.text} bg-clip-text text-2xl text-transparent sm:text-3xl`,
                                        style: {
                                            fontWeight: 900
                                        },
                                        children: accent
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 675,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-sm leading-relaxed text-purple-100/85",
                                        children: text
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 678,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 673,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 669,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 667,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 665,
        columnNumber: 5
    }, this);
}
function tabClass(active) {
    return `py-4 rounded-xl border-2 transition-all ${active ? "bg-gradient-to-r from-purple-600 to-pink-600 border-purple-300 text-white shadow-[0_0_25px_rgba(168,85,247,0.6)]" : "bg-slate-950/50 border-purple-500/30 text-purple-300"}`;
}
function Leaderboard({ snapshot }) {
    const players = snapshot.players;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mb-10 text-center sm:mb-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/20 to-transparent blur-3xl"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 695,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative inline-block",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-4 text-5xl drop-shadow-[0_0_30px_rgba(251,191,36,0.8)] sm:mb-6 sm:text-7xl",
                                children: "♛"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 697,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mb-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl lg:text-7xl",
                                style: {
                                    fontWeight: 900
                                },
                                children: "Таблица лидеров"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 698,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "w-48 h-1 mx-auto bg-gradient-to-r from-transparent via-amber-400 to-transparent rounded-full shadow-[0_0_20px_rgba(251,191,36,0.6)]"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 699,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 696,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "relative mt-5 text-lg uppercase tracking-widest text-purple-300 sm:mt-6 sm:text-2xl",
                        style: {
                            fontWeight: 600
                        },
                        children: snapshot.season?.title
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 701,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 694,
                columnNumber: 7
            }, this),
            players.length >= 3 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-10 grid gap-8 lg:mb-12 lg:grid-cols-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:pt-12",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PlayerCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayerCard"], {
                            ...players[1]
                        }, void 0, false, {
                            fileName: "[project]/src/app/GameClient.tsx",
                            lineNumber: 705,
                            columnNumber: 37
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 705,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute -top-6 left-1/2 z-10 -translate-x-1/2 rounded-full border-2 border-amber-200 bg-gradient-to-r from-amber-400 via-yellow-300 to-amber-400 px-4 py-2 shadow-[0_0_40px_rgba(251,191,36,0.8)] sm:-top-8 sm:border-3 sm:px-6 sm:py-3",
                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                    className: "text-slate-900 uppercase tracking-wider",
                                    style: {
                                        fontWeight: 900
                                    },
                                    children: "Чемпион"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/GameClient.tsx",
                                    lineNumber: 708,
                                    columnNumber: 15
                                }, this)
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 707,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PlayerCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayerCard"], {
                                ...players[0],
                                isTopPlayer: true
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 710,
                                columnNumber: 13
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 706,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "lg:pt-12",
                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PlayerCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayerCard"], {
                            ...players[2]
                        }, void 0, false, {
                            fileName: "[project]/src/app/GameClient.tsx",
                            lineNumber: 712,
                            columnNumber: 37
                        }, this)
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 712,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 704,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-6 md:grid-cols-2 lg:gap-8",
                children: (players.length >= 3 ? players.slice(3) : players).map((player)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PlayerCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PlayerCard"], {
                        ...player
                    }, player.id, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 716,
                        columnNumber: 77
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 715,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 693,
        columnNumber: 5
    }, this);
}
function Rewards({ snapshot, playerPoints, rewardRubUsed, rewardLimit, onClaim, onDelete, busy, isManager }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mb-10 text-center sm:mb-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-amber-500/15 to-transparent blur-3xl"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 744,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mb-4 text-5xl drop-shadow-[0_0_30px_rgba(251,191,36,0.8)] sm:text-7xl",
                        children: "◆"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 745,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "relative mb-4 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl lg:text-7xl",
                        style: {
                            fontWeight: 900
                        },
                        children: "Призы"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 746,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "relative mt-5 text-base uppercase tracking-widest text-purple-300 sm:text-xl",
                        style: {
                            fontWeight: 600
                        },
                        children: "Награды можно выбирать в любой момент, если хватает очков и личного лимита"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 747,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 743,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mb-10 lg:grid-cols-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: isManager ? "Режим руководителя" : "Мои очки",
                        value: isManager ? "Управление" : playerPoints,
                        icon: "★",
                        color: "purple",
                        subtitle: isManager ? "можно удалять призы комнаты" : "доступно для обмена"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 752,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Личный лимит наград",
                        value: `${rewardRubUsed.toLocaleString("ru-RU")} / ${rewardLimit.toLocaleString("ru-RU")} ₽`,
                        icon: "₽",
                        color: "gold",
                        subtitle: `базовый лимит: ${snapshot.room.rewardLimitRub.toLocaleString("ru-RU")} ₽`
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 753,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Статус обмена",
                        value: "Открыт",
                        icon: "⏳",
                        color: "cyan",
                        subtitle: isManager ? "руководитель управляет каталогом" : "можно забрать приз сейчас"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 754,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 751,
                columnNumber: 7
            }, this),
            !isManager && snapshot.claims.length > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: `${panelClass} mb-10`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-2xl text-purple-200 mb-5 uppercase tracking-widest",
                        style: {
                            fontWeight: 800
                        },
                        children: "Мои призы"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 759,
                        columnNumber: 11
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "grid gap-4 md:grid-cols-2",
                        children: snapshot.claims.map((claim)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `rounded-2xl border p-4 sm:p-5 ${claim.issuedAt ? "border-emerald-300/35 bg-emerald-500/10" : "border-amber-300/35 bg-amber-500/10"}`,
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-amber-100 text-lg",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: claim.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 764,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `rounded-full border px-3 py-1 text-xs uppercase tracking-wide ${claim.issuedAt ? "border-emerald-300/45 bg-emerald-500/15 text-emerald-200" : "border-amber-300/45 bg-amber-500/15 text-amber-200"}`,
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: claim.issuedAt ? "выдан" : "ожидает"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 765,
                                                columnNumber: 19
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 763,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-purple-200 text-sm mt-1",
                                        children: claim.description
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 769,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                        className: "text-amber-200 mt-3",
                                        children: [
                                            claim.pointsCost,
                                            " очков · ",
                                            claim.rubleValue.toLocaleString("ru-RU"),
                                            " ₽"
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 770,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, claim.id, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 762,
                                columnNumber: 15
                            }, this))
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 760,
                        columnNumber: 11
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 758,
                columnNumber: 9
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-5 sm:grid-cols-2 lg:grid-cols-3 lg:gap-7",
                children: snapshot.rewards.map((reward, index)=>{
                    const pendingClaim = snapshot.claims.some((claim)=>claim.rewardId === reward.id && !claim.issuedAt);
                    const issuedCount = snapshot.claims.filter((claim)=>claim.rewardId === reward.id && claim.issuedAt).length;
                    const enough = playerPoints >= reward.pointsCost;
                    const capOk = rewardRubUsed + reward.rubleValue <= rewardLimit;
                    const available = reward.available && enough && capOk && !pendingClaim && !isManager;
                    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative group",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `absolute -inset-1 bg-gradient-to-br ${rewardGradient(index)} rounded-3xl blur-xl opacity-60 group-hover:opacity-90 transition-opacity duration-500`
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 786,
                                columnNumber: 15
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: `relative rounded-3xl border-3 overflow-hidden transition-all duration-500 bg-gradient-to-br ${rewardGradient(index)} ${available || isManager ? "border-purple-400/50 group-hover:scale-[1.03]" : "border-slate-600/30 opacity-70"}`,
                                style: {
                                    boxShadow: available || isManager ? "0 0 50px rgba(168,85,247,0.35), inset 0 2px 30px rgba(168,85,247,0.06)" : undefined
                                },
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "absolute top-0 left-0 right-0 h-1/4 bg-gradient-to-b from-white/10 to-transparent"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 788,
                                        columnNumber: 17
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "relative p-5 sm:p-7",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-5 flex items-start justify-between gap-3",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "flex h-14 w-14 items-center justify-center rounded-2xl border-2 border-white/20 bg-slate-950/60 text-3xl sm:h-20 sm:w-20 sm:text-4xl",
                                                        children: "◆"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 791,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        className: "rounded-xl border border-amber-400/40 bg-amber-500/15 px-3 py-2 text-amber-300",
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs uppercase tracking-wide mb-0.5",
                                                                style: {
                                                                    fontWeight: 600
                                                                },
                                                                children: "ценность"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 793,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-lg",
                                                                style: {
                                                                    fontWeight: 900
                                                                },
                                                                children: [
                                                                    reward.rubleValue.toLocaleString("ru-RU"),
                                                                    " ₽"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 794,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 792,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 790,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                className: "text-xl mb-1.5 bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: reward.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 797,
                                                columnNumber: 19
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-gray-400 mb-5",
                                                children: reward.description
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 798,
                                                columnNumber: 19
                                            }, this),
                                            !isManager && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mb-4 flex flex-wrap gap-2",
                                                children: [
                                                    issuedCount > 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-emerald-300/40 bg-emerald-500/15 px-3 py-1 text-xs uppercase tracking-wide text-emerald-200",
                                                        style: {
                                                            fontWeight: 800
                                                        },
                                                        children: [
                                                            "Выдано вам: ",
                                                            issuedCount
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 802,
                                                        columnNumber: 25
                                                    }, this),
                                                    pendingClaim && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-amber-300/40 bg-amber-500/15 px-3 py-1 text-xs uppercase tracking-wide text-amber-200",
                                                        style: {
                                                            fontWeight: 800
                                                        },
                                                        children: "Ожидает выдачи"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 807,
                                                        columnNumber: 25
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 800,
                                                columnNumber: 21
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "flex items-center gap-3 p-4 rounded-xl border mb-5 bg-purple-500/15 border-purple-400/30",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "text-xl",
                                                        children: "★"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 814,
                                                        columnNumber: 21
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                        children: [
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-xs uppercase tracking-wide mb-0.5 text-gray-400",
                                                                style: {
                                                                    fontWeight: 600
                                                                },
                                                                children: "стоимость"
                                                            }, void 0, false, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 816,
                                                                columnNumber: 23
                                                            }, this),
                                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                                className: "text-2xl text-purple-200",
                                                                style: {
                                                                    fontWeight: 900
                                                                },
                                                                children: [
                                                                    reward.pointsCost,
                                                                    " очков"
                                                                ]
                                                            }, void 0, true, {
                                                                fileName: "[project]/src/app/GameClient.tsx",
                                                                lineNumber: 817,
                                                                columnNumber: 23
                                                            }, this)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 815,
                                                        columnNumber: 21
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 813,
                                                columnNumber: 19
                                            }, this),
                                            isManager ? /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                disabled: busy,
                                                onClick: ()=>onDelete(reward.id),
                                                className: "w-full py-4 rounded-xl text-white bg-gradient-to-r from-rose-700 to-pink-700 disabled:opacity-40 transition-all hover:scale-105",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                    loading: busy,
                                                    children: "Удалить приз"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                    lineNumber: 822,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 821,
                                                columnNumber: 21
                                            }, this) : /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                disabled: busy || !available,
                                                onClick: ()=>onClaim(reward.id),
                                                className: "w-full py-4 rounded-xl text-white bg-gradient-to-r from-purple-600 to-pink-600 disabled:from-slate-800 disabled:to-slate-800 disabled:text-slate-500 disabled:cursor-not-allowed transition-all hover:scale-105",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                    loading: busy,
                                                    children: pendingClaim ? "Ожидает выдачи" : !enough ? `Не хватает ${reward.pointsCost - playerPoints}` : !capOk ? "Превышает личный лимит" : issuedCount > 0 ? "Заказать снова" : "Обменять"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                    lineNumber: 826,
                                                    columnNumber: 23
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 825,
                                                columnNumber: 21
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 789,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 787,
                                columnNumber: 15
                            }, this)
                        ]
                    }, reward.id, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 785,
                        columnNumber: 13
                    }, this);
                })
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 777,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 742,
        columnNumber: 5
    }, this);
}
function rewardGradient(index) {
    return [
        "from-slate-950 via-blue-950 to-slate-950",
        "from-slate-950 via-violet-950 to-slate-950",
        "from-slate-950 via-pink-950 to-slate-950",
        "from-slate-950 via-amber-950 to-slate-950",
        "from-slate-950 via-teal-950 to-slate-950",
        "from-slate-950 via-yellow-950 to-slate-950"
    ][index % 6];
}
function SelectedRewards({ snapshot, busy, onIssue }) {
    const pendingCount = snapshot.selectedRewardClaims.filter((claim)=>!claim.issuedAt).length;
    const issuedCount = snapshot.selectedRewardClaims.length - pendingCount;
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-7xl px-4 py-8 sm:px-6 sm:py-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mb-10 text-center sm:mb-12",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-transparent via-cyan-500/15 to-transparent blur-3xl"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 850,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative mb-4 text-5xl drop-shadow-[0_0_30px_rgba(34,211,238,0.8)] sm:text-7xl",
                        children: "◆"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 851,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                        className: "relative mb-4 bg-gradient-to-r from-cyan-200 via-purple-100 to-amber-200 bg-clip-text text-4xl uppercase tracking-wide text-transparent sm:text-6xl",
                        style: {
                            fontWeight: 900
                        },
                        children: "Выбранные призы"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 852,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "relative mt-5 text-base uppercase tracking-widest text-purple-300 sm:text-xl",
                        style: {
                            fontWeight: 600
                        },
                        children: "Заявки игроков этой комнаты на выдачу наград"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 855,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 849,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:mb-10 lg:grid-cols-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Ожидают выдачи",
                        value: pendingCount,
                        icon: "⏳",
                        color: "gold",
                        subtitle: "нужно обработать"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 861,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Выдано",
                        value: issuedCount,
                        icon: "✓",
                        color: "cyan",
                        subtitle: "закрытые заявки"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 862,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Всего выбрано",
                        value: snapshot.selectedRewardClaims.length,
                        icon: "★",
                        color: "purple",
                        subtitle: "по комнате"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 863,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 860,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-5 lg:grid-cols-2 lg:gap-6",
                children: snapshot.selectedRewardClaims.map((claim)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: `relative overflow-hidden rounded-3xl border-2 p-4 sm:p-6 ${claim.issuedAt ? "border-emerald-300/35 bg-emerald-500/10" : "border-amber-300/45 bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 shadow-[0_0_40px_rgba(251,191,36,0.2)]"}`,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "absolute inset-x-0 top-0 h-1/3 bg-gradient-to-b from-white/8 to-transparent"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 869,
                                columnNumber: 13
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "relative flex flex-col gap-5",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between sm:gap-4",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                        className: "text-xs uppercase tracking-widest text-purple-300 mb-2",
                                                        style: {
                                                            fontWeight: 800
                                                        },
                                                        children: "Игрок"
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 873,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                                        className: "text-2xl text-white",
                                                        style: {
                                                            fontWeight: 900
                                                        },
                                                        children: claim.playerName
                                                    }, void 0, false, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 874,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 872,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                className: `rounded-full border px-4 py-2 text-xs uppercase tracking-wide ${claim.issuedAt ? "border-emerald-300/45 bg-emerald-500/15 text-emerald-200" : "border-amber-300/45 bg-amber-500/15 text-amber-200"}`,
                                                style: {
                                                    fontWeight: 900
                                                },
                                                children: claim.issuedAt ? "выдан" : "ожидает"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 876,
                                                columnNumber: 17
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 871,
                                        columnNumber: 15
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "rounded-2xl border border-purple-300/25 bg-slate-950/45 p-5",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-xl bg-gradient-to-r from-amber-200 via-yellow-100 to-amber-200 bg-clip-text text-transparent",
                                                style: {
                                                    fontWeight: 900
                                                },
                                                children: claim.label
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 882,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-sm text-purple-200 mt-1",
                                                children: claim.description
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 883,
                                                columnNumber: 17
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                                className: "mt-4 flex flex-wrap gap-3 text-sm",
                                                children: [
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-purple-300/30 bg-purple-500/15 px-3 py-1 text-purple-100",
                                                        children: [
                                                            claim.pointsCost,
                                                            " очков"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 885,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-amber-300/30 bg-amber-500/15 px-3 py-1 text-amber-100",
                                                        children: [
                                                            claim.rubleValue.toLocaleString("ru-RU"),
                                                            " ₽"
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 886,
                                                        columnNumber: 19
                                                    }, this),
                                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                                        className: "rounded-full border border-cyan-300/30 bg-cyan-500/15 px-3 py-1 text-cyan-100",
                                                        children: [
                                                            "выбран: ",
                                                            formatDateTime(claim.createdAt)
                                                        ]
                                                    }, void 0, true, {
                                                        fileName: "[project]/src/app/GameClient.tsx",
                                                        lineNumber: 887,
                                                        columnNumber: 19
                                                    }, this)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 884,
                                                columnNumber: 17
                                            }, this),
                                            claim.issuedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                                className: "text-emerald-200 text-sm mt-3",
                                                children: [
                                                    "Выдан: ",
                                                    formatDateTime(claim.issuedAt)
                                                ]
                                            }, void 0, true, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 889,
                                                columnNumber: 36
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 881,
                                        columnNumber: 15
                                    }, this),
                                    !claim.issuedAt && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy,
                                        onClick: ()=>onIssue(claim.id),
                                        className: "w-full rounded-xl bg-gradient-to-r from-emerald-600 to-cyan-600 px-6 py-4 text-white disabled:opacity-40 hover:scale-[1.02] transition-all",
                                        style: {
                                            fontWeight: 900
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                            loading: busy,
                                            children: "Отметить как выданный"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 894,
                                            columnNumber: 19
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 893,
                                        columnNumber: 17
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 870,
                                columnNumber: 13
                            }, this)
                        ]
                    }, claim.id, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 868,
                        columnNumber: 11
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 866,
                columnNumber: 7
            }, this),
            snapshot.selectedRewardClaims.length === 0 && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: panelClass,
                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                    className: "text-center text-purple-200 text-xl",
                    style: {
                        fontWeight: 800
                    },
                    children: "Игроки пока не выбрали призы."
                }, void 0, false, {
                    fileName: "[project]/src/app/GameClient.tsx",
                    lineNumber: 904,
                    columnNumber: 11
                }, this)
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 903,
                columnNumber: 9
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 848,
        columnNumber: 5
    }, this);
}
function ManagerPanel({ snapshot, forms, setField, busy, onAction }) {
    const playerId = forms.playerId || snapshot.players[0]?.id || "";
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-12",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                className: "mb-6 bg-gradient-to-r from-purple-300 to-pink-300 bg-clip-text text-3xl uppercase tracking-wide text-transparent sm:mb-8 sm:text-4xl",
                style: {
                    fontWeight: 800
                },
                children: "Панель управления"
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 915,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-6 grid gap-5 lg:grid-cols-2 lg:gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: panelClass,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl text-purple-200 mb-5 uppercase tracking-wide",
                                style: {
                                    fontWeight: 700
                                },
                                children: "Игроки и продажи"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 918,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 gap-3 sm:grid-cols-[1fr_150px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                label: "Новый игрок",
                                                value: forms.newPlayerName,
                                                onChange: (value)=>setField("newPlayerName", value)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 921,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                disabled: busy || !forms.newPlayerName.trim(),
                                                onClick: ()=>onAction({
                                                        action: "createPlayer",
                                                        playerName: forms.newPlayerName
                                                    }),
                                                className: "rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 px-4 py-4 text-white disabled:opacity-40 sm:mt-8",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                    loading: busy,
                                                    children: "Создать"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                    lineNumber: 922,
                                                    columnNumber: 302
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 922,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 920,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(PlayerSelect, {
                                        players: snapshot.players,
                                        value: playerId,
                                        onChange: (value)=>setField("playerId", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 924,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Сумма продажи",
                                        value: forms.saleAmount,
                                        onChange: (value)=>setField("saleAmount", value),
                                        type: "number"
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 925,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy || !playerId,
                                        onClick: ()=>onAction({
                                                action: "sale",
                                                playerMembershipId: playerId,
                                                amount: Number(forms.saleAmount)
                                            }),
                                        className: "w-full px-6 py-4 bg-gradient-to-r from-teal-600 to-cyan-600 text-white rounded-xl shadow-[0_0_20px_rgba(34,211,238,0.35)] disabled:opacity-40",
                                        style: {
                                            fontWeight: 800
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                            loading: busy,
                                            children: "Добавить продажу и +1 прокрутку"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 927,
                                            columnNumber: 15
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 926,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 gap-3 sm:grid-cols-[1fr_170px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                label: "Снять очки",
                                                value: forms.pointsDecrease,
                                                onChange: (value)=>setField("pointsDecrease", value),
                                                type: "number"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 930,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                disabled: busy || !playerId,
                                                onClick: ()=>onAction({
                                                        action: "decreasePoints",
                                                        playerMembershipId: playerId,
                                                        points: Number(forms.pointsDecrease)
                                                    }),
                                                className: "rounded-xl bg-gradient-to-r from-rose-700 to-pink-700 px-4 py-4 text-white disabled:opacity-40 sm:mt-8",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                    loading: busy,
                                                    children: "Уменьшить"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                    lineNumber: 932,
                                                    columnNumber: 17
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 931,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 929,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 919,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 917,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: panelClass,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl text-purple-200 mb-5 uppercase tracking-wide",
                                style: {
                                    fontWeight: 700
                                },
                                children: "Загадки"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 938,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Текст загадки",
                                        value: forms.activePhrase,
                                        onChange: (value)=>setField("activePhrase", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 940,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Ответ на загадку",
                                        value: forms.activeAnswer,
                                        onChange: (value)=>setField("activeAnswer", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 941,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy,
                                        onClick: ()=>onAction({
                                                action: "activePhrase",
                                                question: forms.activePhrase,
                                                answer: forms.activeAnswer
                                            }),
                                        className: "w-full px-6 py-4 bg-gradient-to-r from-cyan-600 to-blue-600 text-white rounded-xl",
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                            loading: busy,
                                            children: "Сохранить загадку"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 942,
                                            columnNumber: 270
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 942,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Будущий текст загадки",
                                        value: forms.futurePhrase,
                                        onChange: (value)=>setField("futurePhrase", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 943,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Будущий ответ",
                                        value: forms.futureAnswer,
                                        onChange: (value)=>setField("futureAnswer", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 944,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy,
                                        onClick: ()=>onAction({
                                                action: "futurePhrase",
                                                question: forms.futurePhrase,
                                                answer: forms.futureAnswer
                                            }),
                                        className: "w-full px-6 py-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-xl",
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                            loading: busy,
                                            children: "Добавить в очередь"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 945,
                                            columnNumber: 274
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 945,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 939,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 937,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 916,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "grid gap-5 lg:grid-cols-2 lg:gap-6",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: panelClass,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl text-purple-200 mb-5 uppercase tracking-wide",
                                style: {
                                    fontWeight: 700
                                },
                                children: "Сезон и суперигра"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 951,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Название нового сезона",
                                        value: forms.seasonTitle,
                                        onChange: (value)=>setField("seasonTitle", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 953,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy,
                                        onClick: ()=>onAction({
                                                action: "newSeason",
                                                title: forms.seasonTitle
                                            }),
                                        className: "w-full px-6 py-4 bg-gradient-to-r from-amber-600 to-yellow-600 text-white rounded-xl",
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                            loading: busy,
                                            children: "Начать новый сезон"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 954,
                                            columnNumber: 238
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 954,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Текст суперигры",
                                        value: forms.superPhrase,
                                        onChange: (value)=>setField("superPhrase", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 955,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Ответ суперигры",
                                        value: forms.superAnswer,
                                        onChange: (value)=>setField("superAnswer", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 956,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy,
                                        onClick: ()=>onAction({
                                                action: "supergame",
                                                question: forms.superPhrase,
                                                answer: forms.superAnswer
                                            }),
                                        className: "w-full px-6 py-4 bg-gradient-to-r from-pink-600 to-rose-600 text-white rounded-xl",
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                            loading: busy,
                                            children: "Начать суперигру"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 957,
                                            columnNumber: 265
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 957,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 952,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 950,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: panelClass,
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                className: "text-xl text-purple-200 mb-5 uppercase tracking-wide",
                                style: {
                                    fontWeight: 700
                                },
                                children: "Призы"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 961,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "space-y-4",
                                children: [
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 gap-3 sm:grid-cols-[1fr_150px]",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                label: "Личный лимит, ₽",
                                                value: forms.rewardLimitRub,
                                                onChange: (value)=>setField("rewardLimitRub", value),
                                                type: "number"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 964,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                                disabled: busy,
                                                onClick: ()=>onAction({
                                                        action: "rewardLimit",
                                                        rewardLimitRub: Number(forms.rewardLimitRub)
                                                    }),
                                                className: "rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 px-4 py-4 text-white disabled:opacity-40 sm:mt-8",
                                                style: {
                                                    fontWeight: 800
                                                },
                                                children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                    loading: busy,
                                                    children: "Сохранить"
                                                }, void 0, false, {
                                                    fileName: "[project]/src/app/GameClient.tsx",
                                                    lineNumber: 965,
                                                    columnNumber: 283
                                                }, this)
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 965,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 963,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Название",
                                        value: forms.rewardLabel,
                                        onChange: (value)=>setField("rewardLabel", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 967,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                        label: "Описание",
                                        value: forms.rewardDescription,
                                        onChange: (value)=>setField("rewardDescription", value)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 968,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                        className: "grid grid-cols-1 gap-3 sm:grid-cols-2",
                                        children: [
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                label: "Цена в очках",
                                                value: forms.rewardPoints,
                                                onChange: (value)=>setField("rewardPoints", value),
                                                type: "number"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 970,
                                                columnNumber: 15
                                            }, this),
                                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(Field, {
                                                label: "Ценность, ₽",
                                                value: forms.rewardRub,
                                                onChange: (value)=>setField("rewardRub", value),
                                                type: "number"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 971,
                                                columnNumber: 15
                                            }, this)
                                        ]
                                    }, void 0, true, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 969,
                                        columnNumber: 13
                                    }, this),
                                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                        disabled: busy,
                                        onClick: ()=>onAction({
                                                action: "reward",
                                                label: forms.rewardLabel,
                                                description: forms.rewardDescription,
                                                pointsCost: Number(forms.rewardPoints),
                                                rubleValue: Number(forms.rewardRub),
                                                available: true
                                            }),
                                        className: "w-full px-6 py-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl",
                                        style: {
                                            fontWeight: 700
                                        },
                                        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                            loading: busy,
                                            children: "Создать приз"
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 973,
                                            columnNumber: 366
                                        }, this)
                                    }, void 0, false, {
                                        fileName: "[project]/src/app/GameClient.tsx",
                                        lineNumber: 973,
                                        columnNumber: 13
                                    }, this)
                                ]
                            }, void 0, true, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 962,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 960,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 949,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 914,
        columnNumber: 5
    }, this);
}
function PlayerSelect({ players, value, onChange }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("label", {
        className: "block",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                className: "block text-sm text-gray-300 mb-2 uppercase tracking-wide",
                style: {
                    fontWeight: 600
                },
                children: "Игрок"
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 984,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("select", {
                value: value,
                onChange: (event)=>onChange(event.target.value),
                className: inputClass,
                children: players.map((player)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("option", {
                        value: player.id,
                        children: player.name
                    }, player.id, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 986,
                        columnNumber: 34
                    }, this))
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 985,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 983,
        columnNumber: 5
    }, this);
}
function SupergameVotePanel({ snapshot, busy, onVote }) {
    const current = snapshot.players.find((player)=>player.id === snapshot.session.membershipId);
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-7xl px-4 pt-6 sm:px-6 sm:pt-8",
        children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
            className: "relative overflow-hidden rounded-3xl border-2 border-pink-400/50 bg-gradient-to-br from-pink-950/80 via-purple-950/80 to-cyan-950/70 p-5 shadow-[0_0_70px_rgba(236,72,153,0.35)] sm:p-7",
            children: [
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "absolute inset-0 bg-gradient-to-r from-pink-500/10 via-purple-500/10 to-cyan-500/10"
                }, void 0, false, {
                    fileName: "[project]/src/app/GameClient.tsx",
                    lineNumber: 997,
                    columnNumber: 9
                }, this),
                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                    className: "relative grid gap-6 lg:grid-cols-[1fr_1.2fr] lg:gap-8",
                    children: [
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            children: [
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-pink-200 uppercase tracking-widest mb-2",
                                    style: {
                                        fontWeight: 900
                                    },
                                    children: "Голосование за суперигру"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/GameClient.tsx",
                                    lineNumber: 1000,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                                    className: "text-4xl text-white mb-3",
                                    style: {
                                        fontWeight: 900
                                    },
                                    children: "72 часа на финальную загадку"
                                }, void 0, false, {
                                    fileName: "[project]/src/app/GameClient.tsx",
                                    lineNumber: 1001,
                                    columnNumber: 13
                                }, this),
                                /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                    className: "text-purple-200",
                                    children: "Согласившиеся играют за множитель призов: успех дает x1.5, провал после 72 часов оставляет x0.5. Отказавшиеся сразу открывают обмен призов."
                                }, void 0, false, {
                                    fileName: "[project]/src/app/GameClient.tsx",
                                    lineNumber: 1002,
                                    columnNumber: 13
                                }, this),
                                snapshot.session.role === "PLAYER" && current?.supergameVote === "PENDING" && /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            disabled: busy,
                                            onClick: ()=>onVote("ACCEPTED"),
                                            className: "px-6 py-4 rounded-xl bg-gradient-to-r from-cyan-600 to-blue-600 text-white disabled:opacity-40",
                                            style: {
                                                fontWeight: 800
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                loading: busy,
                                                children: "Играю"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 1005,
                                                columnNumber: 211
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 1005,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                                            disabled: busy,
                                            onClick: ()=>onVote("DECLINED"),
                                            className: "px-6 py-4 rounded-xl bg-gradient-to-r from-amber-600 to-yellow-600 text-white disabled:opacity-40",
                                            style: {
                                                fontWeight: 800
                                            },
                                            children: /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(ButtonContent, {
                                                loading: busy,
                                                children: "Забираю призы"
                                            }, void 0, false, {
                                                fileName: "[project]/src/app/GameClient.tsx",
                                                lineNumber: 1006,
                                                columnNumber: 214
                                            }, this)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 1006,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, void 0, true, {
                                    fileName: "[project]/src/app/GameClient.tsx",
                                    lineNumber: 1004,
                                    columnNumber: 15
                                }, this)
                            ]
                        }, void 0, true, {
                            fileName: "[project]/src/app/GameClient.tsx",
                            lineNumber: 999,
                            columnNumber: 11
                        }, this),
                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                            className: "grid sm:grid-cols-2 gap-3",
                            children: snapshot.players.map((player)=>/*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                    className: "flex flex-col gap-2 rounded-2xl border border-purple-300/30 bg-slate-950/45 p-4 sm:flex-row sm:items-center sm:justify-between",
                                    children: [
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: "text-white",
                                            style: {
                                                fontWeight: 800
                                            },
                                            children: player.name
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 1013,
                                            columnNumber: 17
                                        }, this),
                                        /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("span", {
                                            className: `px-3 py-1 rounded-full text-xs uppercase tracking-wide border ${voteClass(player.supergameVote)}`,
                                            style: {
                                                fontWeight: 800
                                            },
                                            children: voteLabel(player.supergameVote)
                                        }, void 0, false, {
                                            fileName: "[project]/src/app/GameClient.tsx",
                                            lineNumber: 1014,
                                            columnNumber: 17
                                        }, this)
                                    ]
                                }, player.id, true, {
                                    fileName: "[project]/src/app/GameClient.tsx",
                                    lineNumber: 1012,
                                    columnNumber: 15
                                }, this))
                        }, void 0, false, {
                            fileName: "[project]/src/app/GameClient.tsx",
                            lineNumber: 1010,
                            columnNumber: 11
                        }, this)
                    ]
                }, void 0, true, {
                    fileName: "[project]/src/app/GameClient.tsx",
                    lineNumber: 998,
                    columnNumber: 9
                }, this)
            ]
        }, void 0, true, {
            fileName: "[project]/src/app/GameClient.tsx",
            lineNumber: 996,
            columnNumber: 7
        }, this)
    }, void 0, false, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 995,
        columnNumber: 5
    }, this);
}
function Supergame({ snapshot, revealedLetters, timer }) {
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-16",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "relative mb-10 sm:mb-16",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "absolute inset-0 bg-gradient-to-r from-pink-500/40 via-purple-500/40 to-cyan-500/40 blur-[100px] animate-pulse"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1028,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        className: "relative text-center",
                        children: [
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mb-4 animate-pulse text-6xl drop-shadow-[0_0_40px_rgba(251,191,36,1)] sm:mb-6 sm:text-8xl",
                                children: "★"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 1030,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h2", {
                                className: "mb-6 animate-pulse bg-gradient-to-r from-pink-200 via-purple-100 to-cyan-200 bg-clip-text text-5xl uppercase tracking-wider text-transparent sm:text-7xl lg:text-8xl",
                                style: {
                                    fontWeight: 900
                                },
                                children: "Суперигра"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 1031,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                                className: "mx-auto mb-6 h-2 w-40 rounded-full bg-gradient-to-r from-pink-400 via-purple-400 to-cyan-400 shadow-[0_0_30px_rgba(168,85,247,0.8)] sm:w-64"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 1032,
                                columnNumber: 11
                            }, this),
                            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                                className: "text-xl uppercase tracking-widest text-purple-200 sm:text-3xl",
                                style: {
                                    fontWeight: 700
                                },
                                children: "Финальное испытание сезона"
                            }, void 0, false, {
                                fileName: "[project]/src/app/GameClient.tsx",
                                lineNumber: 1033,
                                columnNumber: 11
                            }, this)
                        ]
                    }, void 0, true, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1029,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 1027,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-8 grid gap-4 sm:grid-cols-2 sm:gap-6 lg:grid-cols-3",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Статус",
                        value: snapshot.season?.supergameActive ? "Активна" : snapshot.season?.supergameVoting ? "Голосование" : "Готово",
                        icon: "⏱",
                        color: "pink",
                        subtitle: "режим финала"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1037,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Таймер",
                        value: timer,
                        icon: "⌛",
                        color: "gold",
                        subtitle: "72 часа после голосования"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1038,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$StatCard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["StatCard"], {
                        title: "Продаж в сезоне",
                        value: snapshot.players.reduce((sum, player)=>sum + player.sales, 0),
                        icon: "₽",
                        color: "cyan",
                        subtitle: `${snapshot.players.reduce((sum, player)=>sum + player.salesAmount, 0).toLocaleString("ru-RU")} ₽`
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1039,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 1036,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "mb-8 rounded-2xl border-2 border-pink-400/50 bg-gradient-to-br from-pink-500/20 via-purple-500/20 to-cyan-500/20 p-5 shadow-[0_0_60px_rgba(236,72,153,0.4)] sm:p-8",
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        className: "text-2xl text-pink-200 mb-3 text-center uppercase tracking-wide",
                        style: {
                            fontWeight: 700
                        },
                        children: "Финальная загадка"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1042,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "mb-6 text-center text-lg text-white sm:text-2xl",
                        style: {
                            fontWeight: 800
                        },
                        children: snapshot.phrase?.question
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1043,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$src$2f$app$2f$components$2f$PhraseBoard$2e$tsx__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["PhraseBoard"], {
                        phrase: snapshot.phrase?.text || "ФИНАЛЬНАЯ ЗАГАДКА",
                        revealedLetters: revealedLetters
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1044,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 1041,
                columnNumber: 7
            }, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 1026,
        columnNumber: 5
    }, this);
}
function guessAward(result) {
    return (result.score ?? 0) * 2;
}
function scoreBreakdown(result) {
    if (result.kind === "MULTIPLIER") {
        return `${result.baseBonus ?? 20} базовых баллов за прокрутку × 2 на барабане`;
    }
    if (result.kind === "EMPTY") {
        return `${result.baseBonus ?? 20} базовых баллов за прокрутку, сектор не добавил очков`;
    }
    return `${result.baseBonus ?? 20} базовых баллов за прокрутку + ${result.sectorPoints ?? result.points ?? 0} выпавших баллов`;
}
function FeedbackOverlay({ feedback, onClose }) {
    const styles = {
        "letter-correct": {
            ring: "border-emerald-300/70 bg-emerald-500/15 text-emerald-100 shadow-[0_0_70px_rgba(16,185,129,0.55)]",
            beam: "from-emerald-300/50 via-cyan-300/35 to-transparent",
            mark: "✓"
        },
        "letter-wrong": {
            ring: "border-rose-300/70 bg-rose-500/15 text-rose-100 shadow-[0_0_70px_rgba(244,63,94,0.55)]",
            beam: "from-rose-300/50 via-pink-300/35 to-transparent",
            mark: "×"
        },
        "letter-repeat": {
            ring: "border-violet-300/70 bg-violet-500/15 text-violet-100 shadow-[0_0_70px_rgba(168,85,247,0.55)]",
            beam: "from-violet-300/50 via-purple-300/35 to-transparent",
            mark: "↺"
        },
        "phrase-wrong": {
            ring: "border-amber-300/70 bg-amber-500/15 text-amber-100 shadow-[0_0_70px_rgba(251,191,36,0.55)]",
            beam: "from-amber-300/50 via-purple-300/35 to-transparent",
            mark: "!"
        }
    }[feedback.kind];
    return /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
        className: "jsx-365706d27b54782e" + " " + "pointer-events-none fixed inset-0 z-40 flex items-center justify-center px-4 sm:px-6",
        children: [
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                className: "jsx-365706d27b54782e" + " " + `absolute inset-0 bg-gradient-radial ${styles.beam} opacity-70 animate-pulse`
            }, void 0, false, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 1090,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                style: {
                    animation: feedback.kind === "letter-wrong" ? "feedbackShake 0.5s ease-out, feedbackFade 10s ease-out forwards" : "feedbackPop 0.55s ease-out, feedbackFade 10s ease-out forwards"
                },
                className: "jsx-365706d27b54782e" + " " + `relative pointer-events-auto w-full max-w-lg rounded-3xl border-2 p-5 text-center backdrop-blur-xl sm:p-8 ${styles.ring}`,
                children: [
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("button", {
                        onClick: onClose,
                        "aria-label": "Закрыть",
                        className: "jsx-365706d27b54782e" + " " + "absolute right-4 top-4 flex h-9 w-9 items-center justify-center rounded-full border border-white/30 bg-white/10 text-white/80 hover:bg-white/20",
                        children: "×"
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1092,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("div", {
                        style: {
                            fontWeight: 900
                        },
                        className: "jsx-365706d27b54782e" + " " + "mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full border-2 border-white/40 bg-white/10 text-4xl sm:h-20 sm:w-20 sm:text-5xl",
                        children: styles.mark
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1095,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("h3", {
                        style: {
                            fontWeight: 900
                        },
                        className: "jsx-365706d27b54782e" + " " + "mb-2 text-2xl sm:text-3xl",
                        children: feedback.title
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1098,
                        columnNumber: 9
                    }, this),
                    /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])("p", {
                        className: "jsx-365706d27b54782e" + " " + "text-base text-white/85",
                        children: feedback.detail
                    }, void 0, false, {
                        fileName: "[project]/src/app/GameClient.tsx",
                        lineNumber: 1099,
                        columnNumber: 9
                    }, this)
                ]
            }, void 0, true, {
                fileName: "[project]/src/app/GameClient.tsx",
                lineNumber: 1091,
                columnNumber: 7
            }, this),
            /*#__PURE__*/ (0, __TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$next$2f$dist$2f$server$2f$route$2d$modules$2f$app$2d$page$2f$vendored$2f$ssr$2f$react$2d$jsx$2d$dev$2d$runtime$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["jsxDEV"])(__TURBOPACK__imported__module__$5b$project$5d2f$node_modules$2f$styled$2d$jsx$2f$style$2e$js__$5b$app$2d$ssr$5d$__$28$ecmascript$29$__["default"], {
                id: "365706d27b54782e",
                children: "@keyframes feedbackPop{0%{opacity:0;transform:scale(.78)}60%{opacity:1;transform:scale(1.04)}to{opacity:1;transform:scale(1)}}@keyframes feedbackShake{0%,to{transform:translate(0)}20%{transform:translate(-14px)}40%{transform:translate(12px)}60%{transform:translate(-8px)}80%{transform:translate(6px)}}@keyframes feedbackFade{0%,72%{opacity:1}to{opacity:0}}"
            }, void 0, false, void 0, this)
        ]
    }, void 0, true, {
        fileName: "[project]/src/app/GameClient.tsx",
        lineNumber: 1089,
        columnNumber: 5
    }, this);
}
function formatCountdown(raw, now) {
    if (!raw) return {
        label: "не задан",
        expired: false
    };
    if (now === null) return {
        label: "загрузка",
        expired: false
    };
    const diff = new Date(raw).getTime() - now;
    if (diff <= 0) return {
        label: "00:00:00",
        expired: true
    };
    const totalSeconds = Math.floor(diff / 1000);
    const days = Math.floor(totalSeconds / 86400);
    const hours = Math.floor(totalSeconds % 86400 / 3600);
    const minutes = Math.floor(totalSeconds % 3600 / 60);
    const seconds = totalSeconds % 60;
    const label = days > 0 ? `${days}д ${pad(hours)}:${pad(minutes)}:${pad(seconds)}` : `${pad(hours)}:${pad(minutes)}:${pad(seconds)}`;
    return {
        label,
        expired: false
    };
}
function pad(value) {
    return value.toString().padStart(2, "0");
}
function formatDateTime(raw) {
    return new Intl.DateTimeFormat("ru-RU", {
        day: "2-digit",
        month: "2-digit",
        hour: "2-digit",
        minute: "2-digit"
    }).format(new Date(raw));
}
function voteLabel(vote) {
    if (vote === "ACCEPTED") return "играет";
    if (vote === "DECLINED") return "забирает";
    return "ждет";
}
function voteClass(vote) {
    if (vote === "ACCEPTED") return "bg-cyan-500/15 border-cyan-300/45 text-cyan-200";
    if (vote === "DECLINED") return "bg-amber-500/15 border-amber-300/45 text-amber-200";
    return "bg-slate-500/15 border-slate-300/25 text-slate-300";
}
}),
];

//# sourceMappingURL=src_app_0i.oh24._.js.map