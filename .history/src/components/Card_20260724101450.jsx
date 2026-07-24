import Link from "next/link";

export default async function Card() {
    const resposta = await fetch('https://api-warehouse-k0ex.onrender.com/api/posicoes', {
        cache: 'no store'
    }
    );

    const product = await resposta.json();

    return (
        <Link href="#posicao" className="border-b border-r border-white bg-amber-400 p-5 text-center text-white hover:brightness-95"><span className="mono block text-xs font-bold">{product.posicao_codigo}</span><strong className="mono mt-1 block text-2xl">{product.percentual_ocupacao}%</strong></Link>
    );
}