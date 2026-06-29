import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { PageHeader } from "#/components/comanda/app-shell";
import { useComanda } from "#/components/comanda/provider";
import { useIsMobile } from "#/hooks/use-is-mobile";
import {
	bestSellers,
	chartData,
	ORDERS,
	PERIOD_DATA,
	type Period,
	STATUS_STYLE,
} from "#/lib/comanda-data";

export const Route = createFileRoute("/app/")({ component: Dashboard });

const card: React.CSSProperties = {
	background: "#fff",
	border: "1px solid #ECE7E0",
	borderRadius: 16,
};

const mono = "'JetBrains Mono', monospace";

function Dashboard() {
	const isMobile = useIsMobile();
	const { products } = useComanda();
	const [period, setPeriod] = useState<Period>("30d");

	const P = PERIOD_DATA[period];
	const showForecast = true;
	const { histBars, fcBars, chartSub } = chartData(false, showForecast);
	const kpis = [
		{
			label: "Faturamento",
			value: P.fat,
			delta: P.fatD,
			sub: `${P.pFat} antes`,
		},
		{ label: "Pedidos", value: P.ped, delta: P.pedD, sub: `${P.pPed} antes` },
		{
			label: "Ticket médio",
			value: P.tick,
			delta: P.tickD,
			sub: `${P.pTick} antes`,
		},
	];
	const sellers = bestSellers(products);
	const recentOrders = ORDERS.slice(0, 4).map((o) => ({
		...o,
		...STATUS_STYLE[o.status],
	}));

	const periods: Period[] = ["7d", "30d", "90d"];
	const periodLabel = (k: Period) =>
		k === "7d" ? "7 dias" : k === "30d" ? "30 dias" : "90 dias";

	return (
		<>
			<PageHeader
				title="Visão geral"
				sub="Acompanhe os resultados da Cantina da Praça"
				showMobileLogo={isMobile}
				actions={
					<div
						style={{
							display: "flex",
							background: "#F4F1EC",
							borderRadius: 11,
							padding: 3,
							gap: 2,
						}}
					>
						{periods.map((k) => {
							const active = period === k;
							return (
								<button
									type="button"
									key={k}
									onClick={() => setPeriod(k)}
									style={{
										border: "none",
										cursor: "pointer",
										font: "600 13px 'Hanken Grotesk', sans-serif",
										padding: "7px 14px",
										borderRadius: 9,
										transition: "all .15s",
										background: active ? "#fff" : "transparent",
										color: active ? "#1C1A17" : "#8A857C",
										boxShadow: active ? "0 1px 3px rgba(0,0,0,.08)" : "none",
									}}
								>
									{periodLabel(k)}
								</button>
							);
						})}
					</div>
				}
			/>

			<div style={{ flex: 1, overflowY: "auto", padding: "26px 28px 96px" }}>
				{/* KPI ROW */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fit,minmax(210px,1fr))",
						gap: 16,
						marginBottom: 18,
					}}
				>
					{kpis.map((k) => (
						<div key={k.label} style={{ ...card, padding: "18px 20px" }}>
							<div
								style={{
									fontSize: 13,
									color: "#8A857C",
									fontWeight: 600,
									marginBottom: 10,
								}}
							>
								{k.label}
							</div>
							<div
								style={{
									fontSize: 28,
									fontWeight: 700,
									letterSpacing: "-.02em",
									fontFamily: mono,
								}}
							>
								{k.value}
							</div>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: 8,
									marginTop: 10,
								}}
							>
								<span
									style={{
										display: "inline-flex",
										alignItems: "center",
										gap: 3,
										color: "#1F8A5B",
										background: "#E7F4EC",
										fontSize: 12.5,
										fontWeight: 700,
										padding: "2px 8px",
										borderRadius: 7,
									}}
								>
									↑ {k.delta}
								</span>
								<span
									style={{
										fontSize: 12,
										color: "#A8A299",
										whiteSpace: "nowrap",
										overflow: "hidden",
										textOverflow: "ellipsis",
									}}
								>
									{k.sub}
								</span>
							</div>
						</div>
					))}
					{/* ML teaser KPI */}
					<div
						style={{
							background: "linear-gradient(150deg,#13325F,#1C1A17)",
							borderRadius: 16,
							padding: "18px 20px",
							color: "#fff",
							position: "relative",
							overflow: "hidden",
						}}
					>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 7,
								marginBottom: 10,
							}}
						>
							<span
								style={{
									background: "#2F6BD6",
									color: "#fff",
									fontSize: 10,
									fontWeight: 700,
									padding: "2px 7px",
									borderRadius: 6,
								}}
							>
								IA
							</span>
							<span style={{ fontSize: 13, color: "#B9C6DB", fontWeight: 600 }}>
								Faturamento previsto
							</span>
						</div>
						<div
							style={{
								fontSize: 28,
								fontWeight: 700,
								letterSpacing: "-.02em",
								fontFamily: mono,
							}}
						>
							{P.ml}
						</div>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 8,
								marginTop: 10,
							}}
						>
							<span
								style={{
									color: "#7FB2FF",
									background: "rgba(47,107,214,.22)",
									fontSize: 12.5,
									fontWeight: 700,
									padding: "2px 8px",
									borderRadius: 7,
								}}
							>
								↑ {P.mlD}
							</span>
							<span style={{ fontSize: 12, color: "#8E9AAE" }}>
								próximos {P.days} dias
							</span>
						</div>
					</div>
				</div>

				{/* CHART + BEST SELLERS */}
				<div
					style={{
						display: "grid",
						gridTemplateColumns: isMobile ? "1fr" : "1.7fr 1fr",
						gap: 16,
						marginBottom: 18,
					}}
				>
					{/* chart */}
					<div style={{ ...card, padding: "22px 24px" }}>
						<div
							style={{
								display: "flex",
								alignItems: "flex-start",
								justifyContent: "space-between",
								flexWrap: "wrap",
								gap: 10,
								marginBottom: 20,
							}}
						>
							<div>
								<h3
									style={{
										fontSize: 16,
										fontWeight: 700,
										letterSpacing: "-.01em",
									}}
								>
									Evolução do faturamento
								</h3>
								<p style={{ fontSize: 13, color: "#9A958C", marginTop: 2 }}>
									{chartSub}
								</p>
							</div>
							<div style={{ display: "flex", gap: 16, alignItems: "center" }}>
								<span
									style={{
										display: "flex",
										alignItems: "center",
										gap: 6,
										fontSize: 12.5,
										color: "#6F6A62",
										fontWeight: 500,
									}}
								>
									<span
										style={{
											width: 11,
											height: 11,
											borderRadius: 3,
											background: "#E76F2B",
										}}
									/>
									Realizado
								</span>
								{showForecast && (
									<span
										style={{
											display: "flex",
											alignItems: "center",
											gap: 6,
											fontSize: 12.5,
											color: "#6F6A62",
											fontWeight: 500,
										}}
									>
										<span
											style={{
												width: 11,
												height: 11,
												borderRadius: 3,
												background:
													"repeating-linear-gradient(45deg,#9DBDF2,#9DBDF2 3px,#fff 3px,#fff 6px)",
												border: "1px solid #2F6BD6",
											}}
										/>
										Previsão IA
									</span>
								)}
							</div>
						</div>
						<div
							style={{
								display: "flex",
								alignItems: "flex-end",
								gap: 5,
								height: 210,
								borderBottom: "1px solid #EFEAE3",
							}}
						>
							{histBars.map((b, i) => (
								<div
									// biome-ignore lint/suspicious/noArrayIndexKey: static chart series
									key={`h${i}`}
									style={{
										flex: 1,
										display: "flex",
										flexDirection: "column",
										alignItems: "center",
										justifyContent: "flex-end",
										height: "100%",
										gap: 8,
									}}
								>
									<div
										title={b.val}
										style={{
											width: "100%",
											maxWidth: 30,
											background: "#E76F2B",
											borderRadius: "6px 6px 0 0",
											height: b.h,
											minHeight: 4,
											transformOrigin: "bottom",
											animation: "grow .6s ease",
										}}
									/>
									<span
										style={{
											fontSize: 10,
											fontFamily: mono,
											color: "#A8A299",
											whiteSpace: "nowrap",
										}}
									>
										{b.label}
									</span>
								</div>
							))}
							{showForecast && (
								<>
									<div
										style={{
											width: 1,
											alignSelf: "stretch",
											borderLeft: "1px dashed #D4CEC5",
											margin: "0 3px",
										}}
									/>
									{fcBars.map((b, i) => (
										<div
											// biome-ignore lint/suspicious/noArrayIndexKey: static chart series
											key={`f${i}`}
											style={{
												flex: 1,
												display: "flex",
												flexDirection: "column",
												alignItems: "center",
												justifyContent: "flex-end",
												height: "100%",
												gap: 8,
											}}
										>
											<div
												title={b.val}
												style={{
													width: "100%",
													maxWidth: 30,
													background:
														"repeating-linear-gradient(45deg,#9DBDF2,#9DBDF2 4px,#EAF1FC 4px,#EAF1FC 8px)",
													border: "1px solid #2F6BD6",
													borderBottom: "none",
													borderRadius: "6px 6px 0 0",
													height: b.h,
													minHeight: 4,
												}}
											/>
											<span
												style={{
													fontSize: 10,
													fontFamily: mono,
													color: "#2F6BD6",
													fontWeight: 600,
													whiteSpace: "nowrap",
												}}
											>
												{b.label}
											</span>
										</div>
									))}
								</>
							)}
						</div>
					</div>

					{/* best sellers */}
					<div style={{ ...card, padding: "22px 24px" }}>
						<h3
							style={{
								fontSize: 16,
								fontWeight: 700,
								letterSpacing: "-.01em",
								marginBottom: 4,
							}}
						>
							Mais vendidos
						</h3>
						<p style={{ fontSize: 13, color: "#9A958C", marginBottom: 18 }}>
							Por faturamento no período
						</p>
						<div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
							{sellers.map((p) => (
								<div key={p.rank}>
									<div
										style={{
											display: "flex",
											alignItems: "center",
											justifyContent: "space-between",
											gap: 10,
											marginBottom: 7,
										}}
									>
										<div
											style={{
												display: "flex",
												alignItems: "center",
												gap: 10,
												minWidth: 0,
											}}
										>
											<span
												style={{
													width: 22,
													height: 22,
													flexShrink: 0,
													borderRadius: 7,
													background: "#F4F1EC",
													color: "#8A857C",
													fontSize: 11,
													fontWeight: 700,
													display: "flex",
													alignItems: "center",
													justifyContent: "center",
													fontFamily: mono,
												}}
											>
												{p.rank}
											</span>
											<div style={{ minWidth: 0 }}>
												<div
													style={{
														fontSize: 13.5,
														fontWeight: 600,
														whiteSpace: "nowrap",
														overflow: "hidden",
														textOverflow: "ellipsis",
													}}
												>
													{p.name}
												</div>
												<div style={{ fontSize: 11.5, color: "#A8A299" }}>
													{p.units}
												</div>
											</div>
										</div>
										<span
											style={{
												fontSize: 13.5,
												fontWeight: 700,
												fontFamily: mono,
												whiteSpace: "nowrap",
											}}
										>
											{p.rev}
										</span>
									</div>
									<div
										style={{
											height: 6,
											background: "#F4F1EC",
											borderRadius: 4,
											overflow: "hidden",
										}}
									>
										<div
											style={{
												height: "100%",
												width: p.shareW,
												background: "#E76F2B",
												borderRadius: 4,
												transition: "width .6s ease",
											}}
										/>
									</div>
								</div>
							))}
						</div>
					</div>
				</div>

				{/* ML INSIGHT CARD */}
				<div style={{ ...card, padding: 24, marginBottom: 18 }}>
					<div
						style={{
							display: "flex",
							alignItems: "flex-start",
							justifyContent: "space-between",
							flexWrap: "wrap",
							gap: 18,
						}}
					>
						<div style={{ flex: 1, minWidth: 260 }}>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: 9,
									marginBottom: 14,
								}}
							>
								<span
									style={{
										background: "#2F6BD6",
										color: "#fff",
										fontSize: 11,
										fontWeight: 700,
										padding: "3px 9px",
										borderRadius: 7,
									}}
								>
									IA · Previsão
								</span>
								<span style={{ fontSize: 13, color: "#9A958C" }}>
									próximos {P.days} dias
								</span>
							</div>
							<div
								style={{
									display: "flex",
									alignItems: "baseline",
									gap: 14,
									flexWrap: "wrap",
									marginBottom: 6,
								}}
							>
								<span
									style={{
										fontSize: 36,
										fontWeight: 700,
										letterSpacing: "-.03em",
										fontFamily: mono,
									}}
								>
									{P.ml}
								</span>
								<span
									style={{
										color: "#2F6BD6",
										background: "#EAF1FC",
										fontSize: 14,
										fontWeight: 700,
										padding: "3px 10px",
										borderRadius: 8,
									}}
								>
									↑ {P.mlD} vs. período atual
								</span>
							</div>
							<p style={{ fontSize: 13.5, color: "#7A746B" }}>
								Intervalo provável{" "}
								<strong style={{ color: "#1C1A17", fontFamily: mono }}>
									{P.mlR}
								</strong>
							</p>
							<div style={{ marginTop: 16, maxWidth: 340 }}>
								<div
									style={{
										display: "flex",
										justifyContent: "space-between",
										fontSize: 12,
										color: "#9A958C",
										marginBottom: 6,
									}}
								>
									<span>Confiança do modelo</span>
									<span style={{ fontWeight: 700, color: "#2F6BD6" }}>
										{P.mlC}
									</span>
								</div>
								<div
									style={{
										height: 7,
										background: "#F0EEEB",
										borderRadius: 5,
										overflow: "hidden",
									}}
								>
									<div
										style={{
											height: "100%",
											width: P.mlC,
											background: "#2F6BD6",
											borderRadius: 5,
											transition: "width .6s ease",
										}}
									/>
								</div>
							</div>
						</div>
						<div
							style={{
								flex: 1,
								minWidth: 260,
								borderLeft: "1px solid #F0EBE4",
								paddingLeft: 22,
							}}
						>
							<div
								style={{
									fontSize: 13,
									fontWeight: 700,
									color: "#4A4640",
									marginBottom: 12,
								}}
							>
								Recomendações do modelo
							</div>
							<div
								style={{ display: "flex", flexDirection: "column", gap: 12 }}
							>
								{[
									{
										c: "#E76F2B",
										t: (
											<>
												Sexta e sábado concentram <strong>38%</strong> do
												faturamento — reforce o estoque do{" "}
												<strong>Combo Família</strong>.
											</>
										),
									},
									{
										c: "#2F6BD6",
										t: (
											<>
												O ticket médio sobe <strong>+4%</strong> quando há
												sobremesa no pedido. Sugira no checkout.
											</>
										),
									},
									{
										c: "#E76F2B",
										t: (
											<>
												Produtos pausados representam <strong>R$ 2.6k</strong>{" "}
												de receita potencial não capturada.
											</>
										),
									},
								].map((r, i) => (
									<div
										// biome-ignore lint/suspicious/noArrayIndexKey: static recommendation list
										key={i}
										style={{ display: "flex", gap: 10 }}
									>
										<span
											style={{
												width: 6,
												height: 6,
												borderRadius: "50%",
												background: r.c,
												marginTop: 7,
												flexShrink: 0,
											}}
										/>
										<p
											style={{
												fontSize: 13.5,
												lineHeight: 1.5,
												color: "#4A4640",
											}}
										>
											{r.t}
										</p>
									</div>
								))}
							</div>
							<p
								style={{
									fontSize: 11.5,
									color: "#B3ADA3",
									marginTop: 14,
									fontStyle: "italic",
								}}
							>
								Modelo de ML em desenvolvimento — valores ilustrativos.
							</p>
						</div>
					</div>
				</div>

				{/* RECENT ORDERS */}
				<div style={{ ...card, padding: "22px 24px" }}>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							justifyContent: "space-between",
							marginBottom: 16,
						}}
					>
						<h3
							style={{ fontSize: 16, fontWeight: 700, letterSpacing: "-.01em" }}
						>
							Pedidos recentes
						</h3>
						<span style={{ fontSize: 13, color: "#E76F2B", fontWeight: 600 }}>
							Ver todos →
						</span>
					</div>
					<div style={{ display: "flex", flexDirection: "column" }}>
						{recentOrders.map((o) => (
							<div
								key={o.id}
								style={{
									display: "flex",
									alignItems: "center",
									gap: 14,
									padding: "12px 0",
									borderTop: "1px solid #F4F1EC",
								}}
							>
								<span
									style={{
										fontFamily: mono,
										fontSize: 13,
										color: "#9A958C",
										width: 54,
										flexShrink: 0,
									}}
								>
									{o.id}
								</span>
								<div style={{ flex: 1, minWidth: 0 }}>
									<div
										style={{
											fontSize: 14,
											fontWeight: 600,
											whiteSpace: "nowrap",
											overflow: "hidden",
											textOverflow: "ellipsis",
										}}
									>
										{o.client}
									</div>
									<div style={{ fontSize: 12, color: "#A8A299" }}>
										{o.items} · {o.time}
									</div>
								</div>
								<span
									style={{
										fontSize: 12,
										fontWeight: 600,
										padding: "3px 10px",
										borderRadius: 20,
										whiteSpace: "nowrap",
										color: o.sc,
										background: o.sb,
									}}
								>
									{o.status}
								</span>
								<span
									style={{
										fontFamily: mono,
										fontSize: 14,
										fontWeight: 700,
										width: 90,
										textAlign: "right",
										flexShrink: 0,
									}}
								>
									{o.total}
								</span>
							</div>
						))}
					</div>
				</div>
			</div>
		</>
	);
}
