// Comanda wordmark: rounded orange tile with a rotated diamond + label.

export function LogoMark({ size = 34 }: { size?: number }) {
	const inner = Math.round(size * 0.35);
	return (
		<div
			style={{
				width: size,
				height: size,
				borderRadius: Math.round(size * 0.26),
				background: "#E76F2B",
				display: "flex",
				alignItems: "center",
				justifyContent: "center",
				flexShrink: 0,
			}}
		>
			<div
				style={{
					width: inner,
					height: inner,
					background: "#fff",
					transform: "rotate(45deg)",
					borderRadius: 2,
				}}
			/>
		</div>
	);
}

export function Logo({
	size = 30,
	fontSize = 17,
}: {
	size?: number;
	fontSize?: number;
}) {
	return (
		<div style={{ display: "flex", alignItems: "center", gap: 11 }}>
			<LogoMark size={size} />
			<span style={{ fontWeight: 700, fontSize, letterSpacing: "-.02em" }}>
				Comanda
			</span>
		</div>
	);
}
