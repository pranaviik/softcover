import Link from 'next/link'
export default function Sidebar(){
    return(
        <nav className="bg-background w-64 h-screen border-r border-muted/30 p-6 flex flex-col" >
            <div className="mb-10">
                <h2 className="text-3xl font-bold text-foreground">Softcover</h2>
                </div>
            <div>
                <ul className="text-muted">
                    <li><Link href="/" className="block text-base hover:text-foreground">Home</Link></li>
                    <li> <Link href="/tbr" className="block text-base hover:text-foreground">To Be Read</Link> </li>
                    <li><Link href="/completed" className="block text-base hover:text-foreground">Completed</Link></li>
                </ul>
            </div>
            <div>

            </div>
        </nav>

    )
}