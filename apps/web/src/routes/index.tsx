import { createFileRoute, useNavigate } from "@tanstack/react-router";
import { Check } from "lucide-react";
import { useState } from "react";
import { Logo } from "#/components/comanda/logo";
import { useIsMobile } from "#/hooks/use-is-mobile";

export const Route = createFileRoute("/")({ component: Onboarding });

const STEP_LABELS = [
	"Passo 1 de 3 · Conta",
	"Passo 2 de 3 · Estabelecimento",
	"Passo 3 de 3 · Pronto",
];

const labelStyle: React.CSSProperties = {
	display: "block",
	fontSize: 13,
	fontWeight: 600,
	color: "#4A4640",
	marginBottom: 7,
};

const inputStyle: React.CSSProperties = {
	width: "100%",
	padding: "12px 14px",
	border: "1px solid #E2DDD5",
	borderRadius: 11,
	fontSize: 15,
	background: "#FBFAF8",
	outline: "none",
	marginBottom: 16,
};

const primaryBtn: React.CSSProperties = {
	width: "100%",
	background: "#E76F2B",
	color: "#fff",
	border: "none",
	padding: 13,
	borderRadius: 11,
	fontWeight: 600,
	fontSize: 15,
	cursor: "pointer",
	boxShadow: "0 2px 8px rgba(231,111,43,.28)",
};

function Onboarding() {
	const navigate = useNavigate();
	const isMobile = useIsMobile();
	const isDesktop = !isMobile;
	const [step, setStep] = useState(0);

	const enterApp = () => navigate({ to: "/app" });
	const next = () => setStep((s) => Math.min(2, s + 1));
	const back = () => setStep((s) => Math.max(0, s - 1));

	return (
		<div
			style={{
				height: "100vh",
				width: "100%",
				display: "flex",
				background: "#F4F1EC",
				color: "#1C1A17",
				overflow: "hidden",
			}}
		>
			{isDesktop && (
				<div
					style={{
						width: "42%",
						maxWidth: 560,
						background: "#1C1A17",
						color: "#F4F1EC",
						padding: "48px 52px",
						display: "flex",
						flexDirection: "column",
						justifyContent: "space-between",
						position: "relative",
						overflow: "hidden",
					}}
				>
					<div
						style={{
							position: "absolute",
							width: 380,
							height: 380,
							borderRadius: "50%",
							background: "#E76F2B",
							opacity: 0.16,
							filter: "blur(20px)",
							right: -120,
							top: -80,
						}}
					/>
					<div
						style={{
							position: "absolute",
							width: 300,
							height: 300,
							borderRadius: "50%",
							background: "#2F6BD6",
							opacity: 0.12,
							filter: "blur(20px)",
							left: -100,
							bottom: 40,
						}}
					/>
					<div style={{ position: "relative", zIndex: 1 }}>
						<Logo size={34} fontSize={19} />
					</div>
					<div style={{ position: "relative", zIndex: 1 }}>
						<div
							style={{
								fontSize: 38,
								lineHeight: 1.12,
								fontWeight: 700,
								letterSpacing: "-.03em",
								marginBottom: 20,
							}}
						>
							Seu negócio,
							<br />
							com inteligência
							<br />
							de dados.
						</div>
						<p
							style={{
								fontSize: 16,
								lineHeight: 1.6,
								color: "#A8A299",
								maxWidth: 380,
							}}
						>
							Cadastre seu estabelecimento, gerencie produtos e acompanhe
							faturamento, mais vendidos e previsões de IA — tudo em um só
							lugar.
						</p>
						<div
							style={{
								display: "flex",
								flexDirection: "column",
								gap: 14,
								marginTop: 32,
							}}
						>
							{[
								{ c: "#E76F2B", t: "Dashboard de faturamento em tempo real" },
								{ c: "#2F6BD6", t: "Previsão de receita com machine learning" },
								{ c: "#E76F2B", t: "Catálogo de produtos com fotos e preços" },
							].map((f) => (
								<div
									key={f.t}
									style={{
										display: "flex",
										alignItems: "center",
										gap: 12,
										fontSize: 14.5,
										color: "#D8D2C8",
									}}
								>
									<span
										style={{
											width: 6,
											height: 6,
											borderRadius: "50%",
											background: f.c,
										}}
									/>
									{f.t}
								</div>
							))}
						</div>
					</div>
					<div
						style={{
							position: "relative",
							zIndex: 1,
							fontSize: 13,
							color: "#79736B",
						}}
					>
						© 2026 Comanda · Plataforma de pedidos
					</div>
				</div>
			)}

			<div
				style={{
					flex: 1,
					display: "flex",
					alignItems: "center",
					justifyContent: "center",
					padding: 32,
					overflowY: "auto",
				}}
			>
				<div style={{ width: "100%", maxWidth: 400 }}>
					<div
						style={{
							display: "flex",
							alignItems: "center",
							gap: 8,
							marginBottom: 6,
						}}
					>
						{[0, 1, 2].map((i) => (
							<div
								key={i}
								style={{
									height: 4,
									borderRadius: 3,
									flex: 1,
									transition: "background .3s",
									background: i <= step ? "#E76F2B" : "#E6E0D8",
								}}
							/>
						))}
					</div>
					<div
						style={{
							fontSize: 13,
							color: "#9A958C",
							fontWeight: 500,
							marginBottom: 22,
						}}
					>
						{STEP_LABELS[step]}
					</div>

					{step === 0 && (
						<>
							<h1
								style={{
									fontSize: 27,
									fontWeight: 700,
									letterSpacing: "-.02em",
									marginBottom: 6,
								}}
							>
								Crie sua conta
							</h1>
							<p style={{ fontSize: 15, color: "#6F6A62", marginBottom: 26 }}>
								Comece grátis. Sem cartão de crédito.
							</p>
							<span style={labelStyle}>Nome completo</span>
							<input placeholder="Ex.: João da Silva" style={inputStyle} />
							<span style={labelStyle}>E-mail</span>
							<input placeholder="voce@email.com" style={inputStyle} />
							<span style={labelStyle}>Senha</span>
							<input
								type="password"
								placeholder="Mínimo 8 caracteres"
								style={{ ...inputStyle, marginBottom: 24 }}
							/>
							<button type="button" onClick={next} style={primaryBtn}>
								Continuar
							</button>
						</>
					)}

					{step === 1 && (
						<>
							<h1
								style={{
									fontSize: 27,
									fontWeight: 700,
									letterSpacing: "-.02em",
									marginBottom: 6,
								}}
							>
								Seu estabelecimento
							</h1>
							<p style={{ fontSize: 15, color: "#6F6A62", marginBottom: 26 }}>
								Conte um pouco sobre o seu negócio.
							</p>
							<span style={labelStyle}>Nome do estabelecimento</span>
							<input placeholder="Ex.: Cantina da Praça" style={inputStyle} />
							<div style={{ display: "flex", gap: 12 }}>
								<div style={{ flex: 1 }}>
									<span style={labelStyle}>Segmento</span>
									<select style={{ ...inputStyle, color: "#1C1A17" }}>
										<option>Restaurante / Food</option>
										<option>Varejo / Loja</option>
										<option>Serviços</option>
										<option>Outro</option>
									</select>
								</div>
								<div style={{ flex: 1 }}>
									<span style={labelStyle}>Telefone</span>
									<input placeholder="(00) 00000-0000" style={inputStyle} />
								</div>
							</div>
							<span style={labelStyle}>Endereço</span>
							<input
								placeholder="Rua, número, bairro, cidade"
								style={{ ...inputStyle, marginBottom: 24 }}
							/>
							<div style={{ display: "flex", gap: 12 }}>
								<button
									type="button"
									onClick={back}
									style={{
										background: "#fff",
										color: "#4A4640",
										border: "1px solid #E2DDD5",
										padding: "13px 18px",
										borderRadius: 11,
										fontWeight: 600,
										fontSize: 15,
										cursor: "pointer",
									}}
								>
									Voltar
								</button>
								<button
									type="button"
									onClick={next}
									style={{ ...primaryBtn, flex: 1, width: "auto" }}
								>
									Continuar
								</button>
							</div>
						</>
					)}

					{step === 2 && (
						<>
							<div
								style={{
									width: 60,
									height: 60,
									borderRadius: 16,
									background: "#E7F4EC",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
									marginBottom: 22,
								}}
							>
								<Check size={30} color="#1F8A5B" strokeWidth={2.5} />
							</div>
							<h1
								style={{
									fontSize: 27,
									fontWeight: 700,
									letterSpacing: "-.02em",
									marginBottom: 6,
								}}
							>
								Tudo pronto!
							</h1>
							<p
								style={{
									fontSize: 15,
									color: "#6F6A62",
									marginBottom: 26,
									lineHeight: 1.6,
								}}
							>
								Sua conta e o estabelecimento{" "}
								<strong style={{ color: "#1C1A17" }}>Cantina da Praça</strong>{" "}
								foram criados. Agora é só cadastrar seus produtos e acompanhar
								os resultados.
							</p>
							<button type="button" onClick={enterApp} style={primaryBtn}>
								Ir para o painel
							</button>
						</>
					)}

					<p
						style={{
							fontSize: 13.5,
							color: "#9A958C",
							textAlign: "center",
							marginTop: 22,
						}}
					>
						Já tem conta?{" "}
						<button
							type="button"
							onClick={enterApp}
							style={{
								color: "#E76F2B",
								fontWeight: 600,
								cursor: "pointer",
								background: "none",
								border: "none",
								padding: 0,
								font: "inherit",
							}}
						>
							Entrar
						</button>
					</p>
				</div>
			</div>
		</div>
	);
}
