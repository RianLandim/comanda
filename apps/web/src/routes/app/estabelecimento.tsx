import { createFileRoute } from "@tanstack/react-router";
import { Clock } from "lucide-react";
import { PageHeader } from "#/components/comanda/app-shell";
import { useIsMobile } from "#/hooks/use-is-mobile";

export const Route = createFileRoute("/app/estabelecimento")({
	component: Estabelecimento,
});

const labelStyle: React.CSSProperties = {
	display: "block",
	fontSize: 13,
	fontWeight: 600,
	color: "#4A4640",
	marginBottom: 7,
};

const fieldStyle: React.CSSProperties = {
	width: "100%",
	padding: "11px 13px",
	border: "1px solid #E2DDD5",
	borderRadius: 10,
	fontSize: 14.5,
	background: "#FBFAF8",
};

function Estabelecimento() {
	const isMobile = useIsMobile();

	return (
		<>
			<PageHeader
				title="Estabelecimento"
				sub="Dados e configurações do seu negócio"
				showMobileLogo={isMobile}
			/>

			<div style={{ flex: 1, overflowY: "auto", padding: "26px 28px 96px" }}>
				<div style={{ maxWidth: 720 }}>
					<div
						style={{
							background: "#fff",
							border: "1px solid #ECE7E0",
							borderRadius: 16,
							padding: 24,
							marginBottom: 18,
						}}
					>
						<div
							style={{
								display: "flex",
								alignItems: "center",
								gap: 18,
								marginBottom: 24,
							}}
						>
							<div
								style={{
									width: 76,
									height: 76,
									borderRadius: 18,
									background:
										"repeating-linear-gradient(135deg,#F4EDE4,#F4EDE4 8px,#EFE7DC 8px,#EFE7DC 16px)",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									fontFamily: "'JetBrains Mono', monospace",
									fontSize: 10,
									color: "#B6A88F",
								}}
							>
								LOGO
							</div>
							<div>
								<div
									style={{
										fontSize: 20,
										fontWeight: 700,
										letterSpacing: "-.02em",
									}}
								>
									Cantina da Praça
								</div>
								<div style={{ fontSize: 13.5, color: "#9A958C", marginTop: 3 }}>
									Restaurante · Aberto agora
								</div>
							</div>
							<button
								type="button"
								style={{
									marginLeft: "auto",
									background: "#fff",
									border: "1px solid #E2DDD5",
									color: "#4A4640",
									padding: "9px 16px",
									borderRadius: 10,
									fontWeight: 600,
									fontSize: 13.5,
									cursor: "pointer",
								}}
							>
								Trocar logo
							</button>
						</div>

						<div
							style={{
								display: "grid",
								gridTemplateColumns: isMobile ? "1fr" : "1fr 1fr",
								gap: 18,
							}}
						>
							<div>
								<span style={labelStyle}>Nome do estabelecimento</span>
								<input defaultValue="Cantina da Praça" style={fieldStyle} />
							</div>
							<div>
								<span style={labelStyle}>Segmento</span>
								<select
									defaultValue="Restaurante / Food"
									style={{ ...fieldStyle, color: "#1C1A17" }}
								>
									<option>Restaurante / Food</option>
									<option>Varejo / Loja</option>
									<option>Serviços</option>
								</select>
							</div>
							<div>
								<span style={labelStyle}>Telefone</span>
								<input defaultValue="(11) 98765-4321" style={fieldStyle} />
							</div>
							<div>
								<span style={labelStyle}>CNPJ</span>
								<input defaultValue="12.345.678/0001-90" style={fieldStyle} />
							</div>
							<div style={{ gridColumn: "1 / -1" }}>
								<span style={labelStyle}>Endereço</span>
								<input
									defaultValue="Praça Central, 120 — Centro, São Paulo/SP"
									style={fieldStyle}
								/>
							</div>
						</div>

						<div style={{ display: "flex", gap: 12, marginTop: 24 }}>
							<button
								type="button"
								style={{
									background: "#E76F2B",
									color: "#fff",
									border: "none",
									padding: "11px 22px",
									borderRadius: 10,
									fontWeight: 600,
									fontSize: 14.5,
									cursor: "pointer",
								}}
							>
								Salvar alterações
							</button>
							<button
								type="button"
								style={{
									background: "#fff",
									border: "1px solid #E2DDD5",
									color: "#4A4640",
									padding: "11px 22px",
									borderRadius: 10,
									fontWeight: 600,
									fontSize: 14.5,
									cursor: "pointer",
								}}
							>
								Cancelar
							</button>
						</div>
					</div>

					<div
						style={{
							background: "#fff",
							border: "1px solid #ECE7E0",
							borderRadius: 16,
							padding: 24,
							display: "flex",
							alignItems: "center",
							gap: 16,
						}}
					>
						<div
							style={{
								width: 42,
								height: 42,
								borderRadius: 11,
								background: "#FCEFE6",
								display: "flex",
								alignItems: "center",
								justifyContent: "center",
								flexShrink: 0,
							}}
						>
							<Clock size={22} color="#E76F2B" />
						</div>
						<div style={{ flex: 1 }}>
							<div style={{ fontSize: 14.5, fontWeight: 700 }}>
								Horário de funcionamento
							</div>
							<div style={{ fontSize: 13, color: "#9A958C", marginTop: 2 }}>
								Seg–Sex 11h–23h · Sáb–Dom 11h–00h
							</div>
						</div>
						<button
							type="button"
							style={{
								background: "#fff",
								border: "1px solid #E2DDD5",
								color: "#4A4640",
								padding: "9px 16px",
								borderRadius: 10,
								fontWeight: 600,
								fontSize: 13.5,
								cursor: "pointer",
							}}
						>
							Editar
						</button>
					</div>
				</div>
			</div>
		</>
	);
}
