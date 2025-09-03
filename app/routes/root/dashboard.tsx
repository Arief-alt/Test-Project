import * as React from 'react'

const Dashboard = () => {
    return (
        <main className="wrapper pt-30">
            <header className="flex flex-col gap-4 justify-center items-center">
                <h1 className="text-3xl font-bold text-white">
                    Dashboard
                </h1>

                <p className="text-xl font-semibold text-gray-100">
                    Subtitle
                </p>
            </header>

            <section className="flex flex-col gap-4 pt-20 justify-center items-center">
                <div className="text-lg text-white">
                    Tests
                </div>
            </section>

            <section className="flex flex-col gap-4 pt-20 justify-center items-center">
                <div className="text-lg text-white">
                    Tests #2
                </div>
            </section>
        </main>
    )
}
export default Dashboard
