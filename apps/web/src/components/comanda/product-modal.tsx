import { UploadCloud, X } from "lucide-react";
import { useState } from "react";
import { useComanda } from "#/components/comanda/provider";
import { PRODUCT_CATEGORIES } from "#/lib/comanda-data";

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

export function ProductModal({ onClose }: { onClose: () => void }) {
	const { addProduct } = useComanda();
	const [name, setName] = useState("");
	const [cat, setCat] = useState(PRODUCT_CATEGORIES[0]);
	const [price, setPrice] = useState("");
	const [desc, setDesc] = useState("");
	const [avail, setAvail] = useState(true);

	const submit = () => {
		const parsed =
			Number.parseFloat(price.replace(".", "").replace(",", ".")) || 0;
		addProduct({ name, cat, price: parsed, avail, desc });
		onClose();
	};

	return (
		<div
			style={{
				position: "fixed",
				inset: 0,
				zIndex: 60,
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				padding: 20,
				animation: "ovr .2s ease",
			}}
		>
			<button
				type="button"
				aria-label="Fechar"
				onClick={onClose}
				style={{
					position: "absolute",
					inset: 0,
					border: "none",
					cursor: "default",
					background: "rgba(28,26,23,.5)",
					backdropFilter: "blur(3px)",
				}}
			/>
			<div
				style={{
					position: "relative",
					zIndex: 1,
					background: "#fff",
					borderRadius: 20,
					width: "100%",
					maxWidth: 480,
					maxHeight: "90vh",
					overflowY: "auto",
					padding: 26,
					animation: "pop .25s cubic-bezier(.34,1.3,.5,1)",
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						marginBottom: 20,
					}}
				>
					<h2
						style={{ fontSize: 20, fontWeight: 700, letterSpacing: "-.02em" }}
					>
						Novo produto
					</h2>
					<button
						type="button"
						onClick={onClose}
						style={{
							background: "#F4F1EC",
							border: "none",
							width: 32,
							height: 32,
							borderRadius: 9,
							cursor: "pointer",
							color: "#6F6A62",
							display: "flex",
							alignItems: "center",
							justifyContent: "center",
						}}
					>
						<X size={17} />
					</button>
				</div>

				<div
					style={{
						height: 130,
						border: "2px dashed #E2DDD5",
						borderRadius: 14,
						background: "#FBFAF8",
						display: "flex",
						flexDirection: "column",
						alignItems: "center",
						justifyContent: "center",
						gap: 8,
						marginBottom: 20,
						cursor: "pointer",
					}}
				>
					<UploadCloud size={26} color="#C2BBB0" />
					<span
						style={{
							fontSize: 12.5,
							color: "#A8A299",
							fontFamily: "'JetBrains Mono', monospace",
						}}
					>
						arraste a foto do produto
					</span>
				</div>

				<span style={labelStyle}>Nome do produto</span>
				<input
					value={name}
					onChange={(e) => setName(e.target.value)}
					placeholder="Ex.: X-Burger Artesanal"
					style={{ ...fieldStyle, marginBottom: 16 }}
				/>

				<div style={{ display: "flex", gap: 12, marginBottom: 16 }}>
					<div style={{ flex: 1.4 }}>
						<span style={labelStyle}>Categoria</span>
						<select
							value={cat}
							onChange={(e) => setCat(e.target.value)}
							style={{ ...fieldStyle, color: "#1C1A17" }}
						>
							{PRODUCT_CATEGORIES.map((c) => (
								<option key={c}>{c}</option>
							))}
						</select>
					</div>
					<div style={{ flex: 1 }}>
						<span style={labelStyle}>Preço (R$)</span>
						<input
							value={price}
							onChange={(e) => setPrice(e.target.value)}
							placeholder="0,00"
							style={{
								...fieldStyle,
								fontFamily: "'JetBrains Mono', monospace",
							}}
						/>
					</div>
				</div>

				<span style={labelStyle}>Descrição</span>
				<textarea
					value={desc}
					onChange={(e) => setDesc(e.target.value)}
					placeholder="Conte os ingredientes e diferenciais..."
					rows={3}
					style={{
						...fieldStyle,
						resize: "none",
						marginBottom: 16,
						fontFamily: "inherit",
					}}
				/>

				<div
					style={{
						display: "flex",
						alignItems: "center",
						justifyContent: "space-between",
						padding: "12px 14px",
						background: "#FBFAF8",
						border: "1px solid #F0EBE4",
						borderRadius: 10,
						marginBottom: 22,
					}}
				>
					<div>
						<div style={{ fontSize: 14, fontWeight: 600 }}>
							Disponível para venda
						</div>
						<div style={{ fontSize: 12, color: "#A8A299" }}>
							Aparece no cardápio dos clientes
						</div>
					</div>
					<button
						type="button"
						onClick={() => setAvail((v) => !v)}
						style={{
							position: "relative",
							width: 42,
							height: 24,
							borderRadius: 20,
							border: "none",
							cursor: "pointer",
							transition: "background .2s",
							background: avail ? "#E76F2B" : "#D6D0C7",
						}}
					>
						<span
							style={{
								position: "absolute",
								top: 3,
								left: 3,
								width: 18,
								height: 18,
								borderRadius: "50%",
								background: "#fff",
								transition: "transform .2s",
								transform: `translateX(${avail ? "18px" : "0"})`,
							}}
						/>
					</button>
				</div>

				<div style={{ display: "flex", gap: 12 }}>
					<button
						type="button"
						onClick={onClose}
						style={{
							flex: 1,
							background: "#fff",
							border: "1px solid #E2DDD5",
							color: "#4A4640",
							padding: 12,
							borderRadius: 11,
							fontWeight: 600,
							fontSize: 14.5,
							cursor: "pointer",
						}}
					>
						Cancelar
					</button>
					<button
						type="button"
						onClick={submit}
						style={{
							flex: 1.6,
							background: "#E76F2B",
							color: "#fff",
							border: "none",
							padding: 12,
							borderRadius: 11,
							fontWeight: 600,
							fontSize: 14.5,
							cursor: "pointer",
							boxShadow: "0 2px 8px rgba(231,111,43,.28)",
						}}
					>
						Salvar produto
					</button>
				</div>
			</div>
		</div>
	);
}
