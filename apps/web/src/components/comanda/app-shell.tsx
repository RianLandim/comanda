import { useNavigate, useRouterState } from "@tanstack/react-router";
import {
	BarChart3,
	ClipboardList,
	LayoutDashboard,
	LogOut,
	type LucideIcon,
	Package,
	Store,
} from "lucide-react";
import type { ReactNode } from "react";
import { LogoMark } from "#/components/comanda/logo";

type NavItem = {
	to: string;
	label: string;
	mobileLabel: string;
	icon: LucideIcon;
	badge?: string;
};

export const NAV_ITEMS: NavItem[] = [
	{
		to: "/app",
		label: "Visão geral",
		mobileLabel: "Visão",
		icon: LayoutDashboard,
	},
	{
		to: "/app/operacao",
		label: "Operação",
		mobileLabel: "Op",
		icon: BarChart3,
	},
	{
		to: "/app/produtos",
		label: "Produtos",
		mobileLabel: "Produtos",
		icon: Package,
	},
	{
		to: "/app/pedidos",
		label: "Pedidos",
		mobileLabel: "Pedidos",
		icon: ClipboardList,
		badge: "3",
	},
	{
		to: "/app/estabelecimento",
		label: "Estabelecimento",
		mobileLabel: "Local",
		icon: Store,
	},
];

function useActivePath() {
	return useRouterState({ select: (s) => s.location.pathname });
}

export function Sidebar() {
	const navigate = useNavigate();
	const pathname = useActivePath();

	return (
		<aside
			style={{
				width: 236,
				flexShrink: 0,
				background: "#fff",
				borderRight: "1px solid #ECE7E0",
				display: "flex",
				flexDirection: "column",
				padding: "20px 14px",
			}}
		>
			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 10,
					padding: "6px 8px 22px",
				}}
			>
				<LogoMark size={30} />
				<span
					style={{ fontWeight: 700, fontSize: 17, letterSpacing: "-.02em" }}
				>
					Comanda
				</span>
			</div>
			<div
				style={{
					fontSize: 11,
					fontWeight: 700,
					letterSpacing: ".08em",
					color: "#B3ADA3",
					padding: "4px 10px 8px",
				}}
			>
				MENU
			</div>
			{NAV_ITEMS.map((item) => {
				const active = pathname === item.to;
				const Icon = item.icon;
				return (
					<button
						type="button"
						key={item.to}
						onClick={() => navigate({ to: item.to })}
						style={{
							display: "flex",
							alignItems: "center",
							gap: 11,
							padding: "10px 12px",
							borderRadius: 11,
							border: "none",
							cursor: "pointer",
							font: "600 14px 'Hanken Grotesk', sans-serif",
							width: "100%",
							textAlign: "left",
							marginBottom: 3,
							transition: "all .15s",
							background: active ? "#FCEFE6" : "transparent",
							color: active ? "#C2541A" : "#5A554C",
						}}
					>
						<Icon size={19} />
						{item.label}
						{item.badge && (
							<span
								style={{
									marginLeft: "auto",
									background: "#E76F2B",
									color: "#fff",
									fontSize: 11,
									fontWeight: 700,
									padding: "1px 7px",
									borderRadius: 20,
								}}
							>
								{item.badge}
							</span>
						)}
					</button>
				);
			})}

			<div
				style={{
					marginTop: "auto",
					background: "#F8F2EC",
					border: "1px solid #F0E4D8",
					borderRadius: 14,
					padding: 14,
				}}
			>
				<div
					style={{
						display: "flex",
						alignItems: "center",
						gap: 7,
						marginBottom: 6,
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
					<span style={{ fontSize: 12.5, fontWeight: 700, color: "#1C1A17" }}>
						Previsão ativa
					</span>
				</div>
				<p style={{ fontSize: 12, color: "#7A746B", lineHeight: 1.5 }}>
					Modelo de receita em desenvolvimento. Previsões ilustrativas.
				</p>
			</div>

			<div
				style={{
					display: "flex",
					alignItems: "center",
					gap: 10,
					padding: "14px 8px 2px",
					marginTop: 8,
					borderTop: "1px solid #F0EBE4",
				}}
			>
				<div
					style={{
						width: 34,
						height: 34,
						borderRadius: "50%",
						background: "#1C1A17",
						color: "#fff",
						display: "flex",
						alignItems: "center",
						justifyContent: "center",
						fontWeight: 700,
						fontSize: 13,
					}}
				>
					JS
				</div>
				<div style={{ flex: 1, minWidth: 0 }}>
					<div
						style={{
							fontSize: 13.5,
							fontWeight: 600,
							whiteSpace: "nowrap",
							overflow: "hidden",
							textOverflow: "ellipsis",
						}}
					>
						João Silva
					</div>
					<div
						style={{
							fontSize: 12,
							color: "#9A958C",
							whiteSpace: "nowrap",
							overflow: "hidden",
							textOverflow: "ellipsis",
						}}
					>
						Cantina da Praça
					</div>
				</div>
				<button
					type="button"
					title="Sair"
					onClick={() => navigate({ to: "/" })}
					style={{
						background: "none",
						border: "none",
						cursor: "pointer",
						color: "#B3ADA3",
						padding: 4,
					}}
				>
					<LogOut size={17} />
				</button>
			</div>
		</aside>
	);
}

export function BottomNav() {
	const navigate = useNavigate();
	const pathname = useActivePath();

	return (
		<nav
			style={{
				flexShrink: 0,
				background: "#fff",
				borderTop: "1px solid #ECE7E0",
				display: "flex",
				padding: "8px 6px 10px",
				position: "absolute",
				bottom: 0,
				left: 0,
				right: 0,
				zIndex: 20,
			}}
		>
			{NAV_ITEMS.map((item) => {
				const active = pathname === item.to;
				const Icon = item.icon;
				return (
					<button
						type="button"
						key={item.to}
						onClick={() => navigate({ to: item.to })}
						style={{
							flex: 1,
							display: "flex",
							flexDirection: "column",
							alignItems: "center",
							gap: 4,
							padding: "6px 0",
							border: "none",
							background: "none",
							cursor: "pointer",
							transition: "color .15s",
							color: active ? "#E76F2B" : "#A8A299",
						}}
					>
						<Icon size={21} />
						<span style={{ fontSize: 10.5, fontWeight: 600 }}>
							{item.mobileLabel}
						</span>
					</button>
				);
			})}
		</nav>
	);
}

export function PageHeader({
	title,
	sub,
	actions,
	showMobileLogo,
}: {
	title: string;
	sub: string;
	actions?: ReactNode;
	showMobileLogo?: boolean;
}) {
	return (
		<header
			style={{
				flexShrink: 0,
				background: "#fff",
				borderBottom: "1px solid #ECE7E0",
				padding: "16px 28px",
				display: "flex",
				alignItems: "center",
				gap: 16,
			}}
		>
			{showMobileLogo && <LogoMark size={28} />}
			<div style={{ flex: 1, minWidth: 0 }}>
				<h1
					style={{
						fontSize: 21,
						fontWeight: 700,
						letterSpacing: "-.02em",
						lineHeight: 1.1,
					}}
				>
					{title}
				</h1>
				<p
					style={{
						fontSize: 13.5,
						color: "#9A958C",
						marginTop: 2,
						whiteSpace: "nowrap",
						overflow: "hidden",
						textOverflow: "ellipsis",
					}}
				>
					{sub}
				</p>
			</div>
			{actions}
		</header>
	);
}
