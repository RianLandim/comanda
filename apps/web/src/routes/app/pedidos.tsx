import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "#/components/comanda/app-shell";
import { useIsMobile } from "#/hooks/use-is-mobile";
import { ORDERS, STATUS_STYLE } from "#/lib/comanda-data";

export const Route = createFileRoute("/app/pedidos")({ component: Pedidos });

const mono = "'JetBrains Mono', monospace";
const cols = "80px 1fr 130px 120px 110px";

function Pedidos() {
	const isMobile = useIsMobile();
	const orders = ORDERS.map((o) => ({ ...o, ...STATUS_STYLE[o.status] }));

	return (
		<>
			<PageHeader
				title="Pedidos"
				sub="Acompanhe os pedidos em tempo real"
				showMobileLogo={isMobile}
			/>

			<div style={{ flex: 1, overflowY: "auto", padding: "26px 28px 96px" }}>
				<div style={{ overflowX: "auto" }}>
					<div
						style={{
							background: "#fff",
							border: "1px solid #ECE7E0",
							borderRadius: 16,
							overflow: "hidden",
							minWidth: 620,
						}}
					>
						<div
							style={{
								display: "grid",
								gridTemplateColumns: cols,
								gap: 14,
								padding: "14px 22px",
								background: "#FBF9F6",
								borderBottom: "1px solid #ECE7E0",
								fontSize: 12,
								fontWeight: 700,
								color: "#9A958C",
								letterSpacing: ".03em",
							}}
						>
							<span>PEDIDO</span>
							<span>CLIENTE</span>
							<span>ITENS</span>
							<span>STATUS</span>
							<span style={{ textAlign: "right" }}>TOTAL</span>
						</div>
						{orders.map((o) => (
							<div
								key={o.id}
								style={{
									display: "grid",
									gridTemplateColumns: cols,
									gap: 14,
									padding: "15px 22px",
									borderBottom: "1px solid #F4F1EC",
									alignItems: "center",
								}}
							>
								<span
									style={{
										fontFamily: mono,
										fontSize: 13,
										color: "#6F6A62",
										fontWeight: 600,
									}}
								>
									{o.id}
								</span>
								<div style={{ minWidth: 0 }}>
									<div style={{ fontSize: 14, fontWeight: 600 }}>
										{o.client}
									</div>
									<div style={{ fontSize: 12, color: "#A8A299" }}>{o.time}</div>
								</div>
								<span style={{ fontSize: 13.5, color: "#6F6A62" }}>
									{o.items}
								</span>
								<span
									style={{
										fontSize: 12,
										fontWeight: 600,
										padding: "3px 11px",
										borderRadius: 20,
										justifySelf: "start",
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
										textAlign: "right",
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
