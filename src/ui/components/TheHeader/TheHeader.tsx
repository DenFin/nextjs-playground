import Link from 'next/link'
export function TheHeader() {

    const navItems = [
        {
            text: 'Home',
            link: '/'
        },
        {
            text: 'About',
            link: '/about'
        }
    ]

    return (
        <header className="py-3">
            <div className="container mx-auto flex justify-between">
                <h1>Learning Next.js</h1>
                <nav>
                    <ul className="flex gap-2">
                        { navItems.map((item, index) => {
                            return (
                                <Link className="bg-white rounded text-black py-1 px-2" href={item.link} key={index}>{ item.text}</Link>
                            )
                        })}
                    </ul>
                </nav>
            </div>
        </header>
    )
}