import {
	createContext,
	type ReactNode,
	useContext,
	useMemo,
	useState,
} from "react";
import {
	INITIAL_KANBAN,
	INITIAL_PRODUCTS,
	type KanbanOrder,
	type Product,
} from "#/lib/comanda-data";

export type NewProductInput = {
	name: string;
	cat: string;
	price: number;
	avail: boolean;
	desc: string;
};

type ComandaContextValue = {
	products: Product[];
	kanban: KanbanOrder[];
	addProduct: (input: NewProductInput) => void;
	advanceOrder: (id: string) => void;
};

const ComandaContext = createContext<ComandaContextValue | null>(null);

export function ComandaProvider({ children }: { children: ReactNode }) {
	const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
	const [kanban, setKanban] = useState<KanbanOrder[]>(INITIAL_KANBAN);

	const value = useMemo<ComandaContextValue>(
		() => ({
			products,
			kanban,
			addProduct: (input) =>
				setProducts((prev) => [
					{
						id: Date.now(),
						name: input.name || "Novo produto",
						cat: input.cat,
						price: input.price,
						sales: 0,
						avail: input.avail,
						desc: input.desc || "Sem descrição.",
					},
					...prev,
				]),
			advanceOrder: (id) =>
				setKanban((prev) =>
					prev.map((k) =>
						k.id === id
							? { ...k, stage: Math.min(4, k.stage + 1), mins: 0 }
							: k,
					),
				),
		}),
		[products, kanban],
	);

	return (
		<ComandaContext.Provider value={value}>{children}</ComandaContext.Provider>
	);
}

export function useComanda() {
	const ctx = useContext(ComandaContext);
	if (!ctx) throw new Error("useComanda must be used within ComandaProvider");
	return ctx;
}
