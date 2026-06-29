import { createFileRoute } from "@tanstack/react-router";
import { Plus } from "lucide-react";
import { useMemo, useState } from "react";
import { PageHeader } from "#/components/comanda/app-shell";
import { ProductModal } from "#/components/comanda/product-modal";
import { useComanda } from "#/components/comanda/provider";
import { useIsMobile } from "#/hooks/use-is-mobile";
import { brl } from "#/lib/comanda-data";

export const Route = createFileRoute("/app/produtos")({ component: Produtos });

const mono = "'JetBrains Mono', monospace";

function Produtos() {
	const isMobile = useIsMobile();
	const { products } = useComanda();
	const [catFilter, setCatFilter] = useState("Todos");
	const [modalOpen, setModalOpen] = useState(false);

	const cats = useMemo(
		() => ["Todos", ...Array.from(new Set(products.map((p) => p.cat)))],
		[products],
	);
	const filtered = products.filter(
		(p) => catFilter === "Todos" || p.cat === catFilter,
	);

	return (
		<>
			<PageHeader
				title="Produtos"
				sub={`${products.length} itens no catálogo`}
				showMobileLogo={isMobile}
				actions={
					<button
						type="button"
						onClick={() => setModalOpen(true)}
						style={{
							display: "flex",
							alignItems: "center",
							gap: 8,
							background: "#E76F2B",
							color: "#fff",
							border: "none",
							padding: "10px 16px",
							borderRadius: 11,
							fontWeight: 600,
							fontSize: 14,
							cursor: "pointer",
							boxShadow: "0 2px 8px rgba(231,111,43,.25)",
						}}
					>
						<Plus size={17} strokeWidth={2.4} />
						Novo produto
					</button>
				}
			/>

			<div style={{ flex: 1, overflowY: "auto", padding: "26px 28px 96px" }}>
				<div
					style={{
						display: "flex",
						gap: 8,
						flexWrap: "wrap",
						marginBottom: 20,
					}}
				>
					{cats.map((c) => {
						const active = catFilter === c;
						return (
							<button
								type="button"
								key={c}
								onClick={() => setCatFilter(c)}
								style={{
									border: "1px solid",
									cursor: "pointer",
									font: "600 13px 'Hanken Grotesk', sans-serif",
									padding: "8px 15px",
									borderRadius: 20,
									transition: "all .15s",
									background: active ? "#1C1A17" : "#fff",
									color: active ? "#fff" : "#5A554C",
									borderColor: active ? "#1C1A17" : "#E6E0D8",
								}}
							>
								{c}
							</button>
						);
					})}
				</div>

				<div
					style={{
						display: "grid",
						gridTemplateColumns: "repeat(auto-fill,minmax(260px,1fr))",
						gap: 16,
					}}
				>
					{filtered.map((p) => (
						<div
							key={p.id}
							style={{
								background: "#fff",
								border: "1px solid #ECE7E0",
								borderRadius: 16,
								overflow: "hidden",
								display: "flex",
								flexDirection: "column",
							}}
						>
							<div
								style={{
									height: 130,
									background:
										"repeating-linear-gradient(135deg,#F4EDE4,#F4EDE4 9px,#EFE7DC 9px,#EFE7DC 18px)",
									position: "relative",
									display: "flex",
									alignItems: "center",
									justifyContent: "center",
								}}
							>
								<span
									style={{
										fontFamily: mono,
										fontSize: 11,
										color: "#B6A88F",
										letterSpacing: ".04em",
									}}
								>
									foto do produto
								</span>
								<span
									style={{
										position: "absolute",
										top: 10,
										right: 10,
										fontSize: 11,
										fontWeight: 600,
										padding: "3px 9px",
										borderRadius: 20,
										color: p.avail ? "#1F8A5B" : "#9A958C",
										background: p.avail ? "#E7F4EC" : "#F0EEEB",
									}}
								>
									{p.avail ? "Disponível" : "Pausado"}
								</span>
							</div>
							<div
								style={{
									padding: "14px 16px",
									display: "flex",
									flexDirection: "column",
									flex: 1,
								}}
							>
								<div
									style={{
										fontSize: 11,
										fontWeight: 600,
										color: "#A8896A",
										background: "#FAF3EB",
										alignSelf: "flex-start",
										padding: "2px 8px",
										borderRadius: 6,
										marginBottom: 8,
									}}
								>
									{p.cat}
								</div>
								<div
									style={{
										fontSize: 15,
										fontWeight: 700,
										letterSpacing: "-.01em",
										marginBottom: 4,
									}}
								>
									{p.name}
								</div>
								<div
									style={{
										fontSize: 12.5,
										color: "#9A958C",
										marginBottom: 14,
										lineHeight: 1.4,
									}}
								>
									{p.desc}
								</div>
								<div
									style={{
										marginTop: "auto",
										display: "flex",
										alignItems: "center",
										justifyContent: "space-between",
										paddingTop: 12,
										borderTop: "1px solid #F4F1EC",
									}}
								>
									<span
										style={{ fontSize: 18, fontWeight: 700, fontFamily: mono }}
									>
										{brl(p.price)}
									</span>
									<span style={{ fontSize: 12, color: "#A8A299" }}>
										{p.sales} vendas
									</span>
								</div>
							</div>
						</div>
					))}
				</div>
			</div>

			{modalOpen && <ProductModal onClose={() => setModalOpen(false)} />}
		</>
	);
}
