import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "#/components/comanda/app-shell";
import { useComanda } from "#/components/comanda/provider";
import { useIsMobile } from "#/hooks/use-is-mobile";
import { brl, brl0, chChip, minChip, STAGE_DEFS } from "#/lib/comanda-data";

export const Route = createFileRoute("/app/operacao")({ component: Operacao });

const mono = "'JetBrains Mono', monospace";

function Operacao() {
	const isMobile = useIsMobile();
	const { kanban, advanceOrder } = useComanda();

	const cols = STAGE_DEFS.map((sd) => {
		const orders = kanban.filter((o) => o.stage === sd.key);
		const sum = orders.reduce((a, o) => a + o.total, 0);
		return {
			...sd,
			orders,
			count: orders.length,
			sum: brl0(sum),
			empty: orders.length === 0,
		};
	});
	const opActive = kanban.filter((o) => o.stage < 4).length;
	const opDone = kanban.filter((o) => o.stage === 4).length;
	const opRevenue = brl0(kanban.reduce((a, o) => a + o.total, 0));

	return (
		<>
			<PageHeader
				title="Operação do dia"
				sub="Acompanhe o fluxo dos pedidos em tempo real"
				showMobileLogo={isMobile}
			/>

			<div style={{ flex: 1, overflowY: "auto", padding: "26px 28px 96px" }}>
				{/* op stats bar */}
				<div
					style={{
						display: "flex",
						flexWrap: "wrap",
						alignItems: "center",
						gap: 14,
						background: "#fff",
						border: "1px solid #ECE7E0",
						borderRadius: 14,
						padding: "14px 18px",
						marginBottom: 18,
					}}
				>
					<div style={{ display: "flex", alignItems: "center", gap: 9 }}>
						<span
							style={{
								width: 9,
								height: 9,
								borderRadius: "50%",
								background: "#1F8A5B",
								boxShadow: "0 0 0 4px #E7F4EC",
							}}
						/>
						<span style={{ fontSize: 14.5, fontWeight: 700 }}>
							Estabelecimento aberto
						</span>
					</div>
					<span style={{ width: 1, height: 22, background: "#ECE7E0" }} />
					<div style={{ display: "flex", alignItems: "center", gap: 7 }}>
						<span
							style={{
								fontSize: 20,
								fontWeight: 700,
								fontFamily: mono,
								color: "#E76F2B",
							}}
						>
							{opActive}
						</span>
						<span style={{ fontSize: 13, color: "#8A857C" }}>
							pedidos ativos
						</span>
					</div>
					<div style={{ display: "flex", alignItems: "center", gap: 7 }}>
						<span
							style={{
								fontSize: 20,
								fontWeight: 700,
								fontFamily: mono,
								color: "#1F8A5B",
							}}
						>
							{opDone}
						</span>
						<span style={{ fontSize: 13, color: "#8A857C" }}>
							concluídos hoje
						</span>
					</div>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: 7,
							marginLeft: "auto",
						}}
					>
						<span style={{ fontSize: 13, color: "#8A857C" }}>
							Faturamento do dia
						</span>
						<span style={{ fontSize: 20, fontWeight: 700, fontFamily: mono }}>
							{opRevenue}
						</span>
					</div>
				</div>

				{/* board */}
				<div
					style={{
						display: "flex",
						gap: 14,
						overflowX: "auto",
						paddingBottom: 8,
						alignItems: "flex-start",
					}}
				>
					{cols.map((col) => (
						<div
							key={col.key}
							style={{
								flex: 1,
								minWidth: 264,
								background: "#F8F6F2",
								border: "1px solid #ECE7E0",
								borderRadius: 14,
								display: "flex",
								flexDirection: "column",
							}}
						>
							<div
								style={{
									display: "flex",
									alignItems: "center",
									gap: 9,
									padding: "14px 15px 12px",
									borderBottom: "1px solid #ECE7E0",
								}}
							>
								<span
									style={{
										width: 8,
										height: 8,
										borderRadius: 3,
										background: col.accent,
									}}
								/>
								<span style={{ fontSize: 13.5, fontWeight: 700 }}>
									{col.title}
								</span>
								<span
									style={{
										fontSize: 12,
										fontWeight: 700,
										color: col.accent,
										background: col.soft,
										padding: "1px 8px",
										borderRadius: 20,
									}}
								>
									{col.count}
								</span>
								<span
									style={{
										marginLeft: "auto",
										fontSize: 12,
										fontFamily: mono,
										color: "#9A958C",
									}}
								>
									{col.sum}
								</span>
							</div>
							<div
								style={{
									display: "flex",
									flexDirection: "column",
									gap: 10,
									padding: 12,
								}}
							>
								{col.orders.map((o) => {
									const mc = minChip(o.mins);
									const cc = chChip(o.channel);
									return (
										<div
											key={o.id}
											style={{
												background: "#fff",
												border: "1px solid #ECE7E0",
												borderRadius: 12,
												padding: "13px 14px",
												boxShadow: "0 1px 2px rgba(28,26,23,.04)",
											}}
										>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													gap: 7,
													marginBottom: 9,
												}}
											>
												<span
													style={{
														fontFamily: mono,
														fontSize: 12.5,
														fontWeight: 700,
														color: "#6F6A62",
													}}
												>
													{o.id}
												</span>
												<span
													style={{
														fontSize: 11,
														fontWeight: 600,
														padding: "1px 8px",
														borderRadius: 20,
														color: cc.c,
														background: cc.b,
													}}
												>
													{o.channel}
												</span>
												<span
													style={{
														marginLeft: "auto",
														fontSize: 11,
														fontWeight: 600,
														fontFamily: mono,
														padding: "1px 8px",
														borderRadius: 20,
														color: mc.c,
														background: mc.b,
													}}
												>
													{o.mins} min
												</span>
											</div>
											<div
												style={{
													fontSize: 14,
													fontWeight: 700,
													letterSpacing: "-.01em",
													marginBottom: 4,
												}}
											>
												{o.client}
											</div>
											<div
												style={{
													fontSize: 12.5,
													color: "#8A857C",
													lineHeight: 1.4,
													marginBottom: 11,
												}}
											>
												{o.items}
											</div>
											<div
												style={{
													display: "flex",
													alignItems: "center",
													justifyContent: "space-between",
													gap: 8,
												}}
											>
												<span
													style={{
														fontSize: 15,
														fontWeight: 700,
														fontFamily: mono,
													}}
												>
													{brl(o.total)}
												</span>
												{col.next && (
													<button
														type="button"
														onClick={() => advanceOrder(o.id)}
														style={{
															display: "flex",
															alignItems: "center",
															gap: 5,
															border: "none",
															cursor: "pointer",
															font: "600 12.5px 'Hanken Grotesk', sans-serif",
															padding: "7px 12px",
															borderRadius: 9,
															color: "#fff",
															background: col.accent,
														}}
													>
														{col.next} →
													</button>
												)}
											</div>
										</div>
									);
								})}
								{col.empty && (
									<div
										style={{
											textAlign: "center",
											padding: "22px 8px",
											fontSize: 12.5,
											color: "#B3ADA3",
											border: "1px dashed #E0DAD1",
											borderRadius: 10,
										}}
									>
										Nenhum pedido
									</div>
								)}
							</div>
						</div>
					))}
				</div>
			</div>
		</>
	);
}
