import { createFileRoute, Outlet } from "@tanstack/react-router";
import { BottomNav, Sidebar } from "#/components/comanda/app-shell";
import { ComandaProvider } from "#/components/comanda/provider";
import { useIsMobile } from "#/hooks/use-is-mobile";

export const Route = createFileRoute("/app")({ component: AppLayout });

function AppLayout() {
	const isMobile = useIsMobile();

	return (
		<ComandaProvider>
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
				{!isMobile && <Sidebar />}
				<main
					style={{
						flex: 1,
						minWidth: 0,
						display: "flex",
						flexDirection: "column",
						overflow: "hidden",
						position: "relative",
					}}
				>
					<Outlet />
					{isMobile && <BottomNav />}
				</main>
			</div>
		</ComandaProvider>
	);
}
