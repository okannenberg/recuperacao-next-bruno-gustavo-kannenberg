export default async function Card( { params } ) {
    const { id } = await params;

    const res = await fetch(`https://api-warehouse-k0ex.onrender.com/api/${id}`, {
        cache: 'no-store'
    });

    const product = await res.json();

    return (
        <a href="#posicao" className="border-b border-r border-white bg-amber-400 p-5 text-center text-white hover:brightness-95"><span className="mono block text-xs font-bold">{product.posicao_codigo}</span><strong className="mono mt-1 block text-2xl">{product.percentual_ocupacao}%</strong></a>
    );
}