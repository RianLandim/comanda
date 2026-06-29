// Domain types + mock data + formatting helpers for the Comanda frontend.
// Ported 1:1 from the Claude Design source (Comanda.dc.html).

export type Product = {
	id: number;
	name: string;
	cat: string;
	price: number;
	sales: number;
	avail: boolean;
	desc: string;
};

export type KanbanOrder = {
	id: string;
	client: string;
	channel: "Delivery" | "Balcão" | "Mesa";
	items: string;
	total: number;
	mins: number;
	stage: number;
};

export type OrderStatus = "Em preparo" | "A caminho" | "Entregue" | "Cancelado";

export type Order = {
	id: string;
	client: string;
	items: string;
	total: string;
	status: OrderStatus;
	time: string;
};

export type Period = "7d" | "30d" | "90d";

// ---- formatting ----
export const brl = (n: number) =>
	`R$ ${n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const brl0 = (n: number) =>
	`R$ ${Math.round(n).toLocaleString("pt-BR")}`;

// ---- period KPIs + ML ----
export type PeriodData = {
	fat: string;
	fatD: string;
	ped: string;
	pedD: string;
	tick: string;
	tickD: string;
	pFat: string;
	pPed: string;
	pTick: string;
	ml: string;
	mlD: string;
	mlR: string;
	mlC: string;
	days: string;
};

export const PERIOD_DATA: Record<Period, PeriodData> = {
	"7d": {
		fat: "R$ 12.480",
		fatD: "6,2%",
		ped: "318",
		pedD: "4,0%",
		tick: "R$ 39,24",
		tickD: "2,1%",
		pFat: "R$ 11.750",
		pPed: "306",
		pTick: "R$ 38,43",
		ml: "R$ 13.900",
		mlD: "11,4%",
		mlR: "R$ 12.800 – R$ 15.100",
		mlC: "81%",
		days: "7",
	},
	"30d": {
		fat: "R$ 48.250",
		fatD: "12,4%",
		ped: "1.284",
		pedD: "8,1%",
		tick: "R$ 37,58",
		tickD: "3,9%",
		pFat: "R$ 42.940",
		pPed: "1.187",
		pTick: "R$ 36,17",
		ml: "R$ 54.800",
		mlD: "13,6%",
		mlR: "R$ 51.200 – R$ 58.100",
		mlC: "86%",
		days: "30",
	},
	"90d": {
		fat: "R$ 138.600",
		fatD: "18,7%",
		ped: "3.642",
		pedD: "15,2%",
		tick: "R$ 38,05",
		tickD: "3,0%",
		pFat: "R$ 116.750",
		pPed: "3.161",
		pTick: "R$ 36,94",
		ml: "R$ 162.000",
		mlD: "16,9%",
		mlR: "R$ 150.300 – R$ 176.400",
		mlC: "84%",
		days: "90",
	},
};

// ---- chart ----
export type Bar = { h: string; label: string; val: string };

export function chartData(granular: boolean, showForecast: boolean) {
	let hist: number[];
	let fc: number[];
	let hLabels: string[];
	let fLabels: string[];
	if (granular) {
		hist = [
			920, 1050, 880, 1200, 1340, 1100, 760, 1020, 1180, 950, 1300, 1420, 1220,
			840,
		];
		fc = [1150, 1280, 1400, 1330, 1500];
		const wd = ["S", "T", "Q", "Q", "S", "S", "D"];
		hLabels = hist.map((_, i) => wd[i % 7]);
		fLabels = fc.map((_, i) => wd[i % 7]);
	} else {
		hist = [3800, 4200, 4050, 4700, 4500, 5100, 5400, 5600];
		fc = [5900, 6200, 6500];
		hLabels = hist.map((_, i) => `S${i + 1}`);
		fLabels = fc.map((_, i) => `P${i + 1}`);
	}
	const maxV = Math.max(...hist, ...(showForecast ? fc : [0]));
	const histBars: Bar[] = hist.map((v, i) => ({
		h: `${((v / maxV) * 100).toFixed(1)}%`,
		label: hLabels[i],
		val: brl0(v),
	}));
	const fcBars: Bar[] = fc.map((v, i) => ({
		h: `${((v / maxV) * 100).toFixed(1)}%`,
		label: fLabels[i],
		val: brl0(v),
	}));
	const chartSub = granular
		? "Diário · realizado e previsto"
		: "Semanal · realizado e previsto";
	return { histBars, fcBars, chartSub };
}

// ---- best sellers ----
export function bestSellers(products: Product[]) {
	const bs = products
		.map((p) => ({ ...p, rev: p.price * p.sales }))
		.sort((a, b) => b.rev - a.rev)
		.slice(0, 5);
	const topRev = bs[0] ? bs[0].rev : 1;
	return bs.map((p, i) => ({
		rank: i + 1,
		name: p.name,
		units: `${p.sales} un. vendidas`,
		rev: brl0(p.rev),
		shareW: `${((p.rev / topRev) * 100).toFixed(0)}%`,
	}));
}

// ---- order status colors ----
export const STATUS_STYLE: Record<OrderStatus, { sc: string; sb: string }> = {
	"Em preparo": { sc: "#C2541A", sb: "#FCEFE6" },
	"A caminho": { sc: "#2F6BD6", sb: "#EAF1FC" },
	Entregue: { sc: "#1F8A5B", sb: "#E7F4EC" },
	Cancelado: { sc: "#9A958C", sb: "#F0EEEB" },
};

export const ORDERS: Order[] = [
	{
		id: "#1048",
		client: "Mariana Costa",
		items: "4 itens",
		total: "R$ 92,40",
		status: "Em preparo",
		time: "há 4 min",
	},
	{
		id: "#1047",
		client: "Rafael Lima",
		items: "2 itens",
		total: "R$ 51,80",
		status: "A caminho",
		time: "há 12 min",
	},
	{
		id: "#1046",
		client: "Beatriz Souza",
		items: "1 item",
		total: "R$ 28,90",
		status: "Entregue",
		time: "há 26 min",
	},
	{
		id: "#1045",
		client: "Carlos Mendes",
		items: "3 itens",
		total: "R$ 74,00",
		status: "Entregue",
		time: "há 38 min",
	},
	{
		id: "#1044",
		client: "Ana Ribeiro",
		items: "5 itens",
		total: "R$ 118,50",
		status: "Cancelado",
		time: "há 51 min",
	},
	{
		id: "#1043",
		client: "Pedro Alves",
		items: "2 itens",
		total: "R$ 45,40",
		status: "Entregue",
		time: "há 1 h",
	},
];

// ---- kanban stages ----
export type StageDef = {
	key: number;
	title: string;
	accent: string;
	soft: string;
	next: string | null;
};

export const STAGE_DEFS: StageDef[] = [
	{
		key: 0,
		title: "Recebidos",
		accent: "#C2541A",
		soft: "#FCEFE6",
		next: "Iniciar preparo",
	},
	{
		key: 1,
		title: "Em preparo",
		accent: "#2F6BD6",
		soft: "#EAF1FC",
		next: "Marcar pronto",
	},
	{
		key: 2,
		title: "Prontos",
		accent: "#8A5BC2",
		soft: "#F1EAFB",
		next: "Despachar",
	},
	{
		key: 3,
		title: "Em entrega",
		accent: "#B8860B",
		soft: "#FAF3DC",
		next: "Concluir",
	},
	{
		key: 4,
		title: "Concluídos",
		accent: "#1F8A5B",
		soft: "#E7F4EC",
		next: null,
	},
];

export const minChip = (m: number) =>
	m >= 25
		? { c: "#C0392B", b: "#FBEAE7" }
		: m >= 15
			? { c: "#B8860B", b: "#FAF3DC" }
			: { c: "#6F6A62", b: "#F0EEEB" };

export const chChip = (ch: KanbanOrder["channel"]) =>
	({
		Delivery: { c: "#2F6BD6", b: "#EAF1FC" },
		Balcão: { c: "#C2541A", b: "#FCEFE6" },
		Mesa: { c: "#1F8A5B", b: "#E7F4EC" },
	})[ch];

// ---- initial mock state ----
export const INITIAL_PRODUCTS: Product[] = [
	{
		id: 1,
		name: "X-Burger Artesanal",
		cat: "Lanches",
		price: 28.9,
		sales: 342,
		avail: true,
		desc: "Blend 180g, queijo cheddar, bacon e molho da casa.",
	},
	{
		id: 2,
		name: "Combo Família",
		cat: "Combos",
		price: 64.0,
		sales: 198,
		avail: true,
		desc: "4 lanches + 2 batatas + 4 refrigerantes.",
	},
	{
		id: 3,
		name: "Batata Rústica",
		cat: "Acompanhamentos",
		price: 18.5,
		sales: 287,
		avail: true,
		desc: "Batata com casca, alecrim e parmesão.",
	},
	{
		id: 4,
		name: "Refrigerante Lata",
		cat: "Bebidas",
		price: 7.0,
		sales: 521,
		avail: true,
		desc: "Lata 350ml gelada. Diversos sabores.",
	},
	{
		id: 5,
		name: "Brownie com Sorvete",
		cat: "Sobremesas",
		price: 16.9,
		sales: 156,
		avail: false,
		desc: "Brownie quente com bola de sorvete de creme.",
	},
	{
		id: 6,
		name: "Salada Caesar",
		cat: "Saladas",
		price: 24.0,
		sales: 89,
		avail: true,
		desc: "Alface, croutons, frango grelhado e molho caesar.",
	},
];

export const INITIAL_KANBAN: KanbanOrder[] = [
	{
		id: "#1052",
		client: "Helena Dias",
		channel: "Delivery",
		items: "2× X-Burger · 1× Batata",
		total: 76.3,
		mins: 2,
		stage: 0,
	},
	{
		id: "#1051",
		client: "Bruno Tavares",
		channel: "Balcão",
		items: "1× Combo Família",
		total: 64.0,
		mins: 5,
		stage: 0,
	},
	{
		id: "#1050",
		client: "Mesa 7",
		channel: "Mesa",
		items: "3× Refrigerante · 2× Batata",
		total: 58.0,
		mins: 9,
		stage: 1,
	},
	{
		id: "#1049",
		client: "Sofia Andrade",
		channel: "Delivery",
		items: "1× Salada Caesar · 1× Brownie",
		total: 40.9,
		mins: 14,
		stage: 1,
	},
	{
		id: "#1048",
		client: "Mariana Costa",
		channel: "Delivery",
		items: "2× X-Burger · 1× Refri",
		total: 64.8,
		mins: 18,
		stage: 1,
	},
	{
		id: "#1047",
		client: "Rafael Lima",
		channel: "Balcão",
		items: "1× X-Burger · 1× Batata",
		total: 47.4,
		mins: 11,
		stage: 2,
	},
	{
		id: "#1046",
		client: "Mesa 3",
		channel: "Mesa",
		items: "1× Combo Família",
		total: 64.0,
		mins: 6,
		stage: 2,
	},
	{
		id: "#1045",
		client: "Carlos Mendes",
		channel: "Delivery",
		items: "3× X-Burger",
		total: 86.7,
		mins: 22,
		stage: 3,
	},
	{
		id: "#1044",
		client: "Ana Ribeiro",
		channel: "Delivery",
		items: "1× Combo · 1× Brownie",
		total: 80.9,
		mins: 28,
		stage: 3,
	},
	{
		id: "#1043",
		client: "Pedro Alves",
		channel: "Balcão",
		items: "2× Batata · 2× Refri",
		total: 51.0,
		mins: 31,
		stage: 4,
	},
	{
		id: "#1042",
		client: "Mesa 5",
		channel: "Mesa",
		items: "2× Salada Caesar",
		total: 48.0,
		mins: 35,
		stage: 4,
	},
];

export const PRODUCT_CATEGORIES = [
	"Lanches",
	"Combos",
	"Acompanhamentos",
	"Bebidas",
	"Sobremesas",
	"Saladas",
];
