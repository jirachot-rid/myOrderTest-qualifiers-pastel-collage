import './App.css'

function App() {

  return (
      <div className="flex w-full min-h-screen bg-white items-center justify-center shadow-sm font-display text-base sm:text-xl md:text-3xl lg:text-6xl">
        <div className="aspect-[1/1] flex items-center justify-center text-red-800 " style={{width:`calc(100vw / 21 * 1 * 9)`, background: `linear-gradient(135deg,rgba(255, 175, 175, 1) 1%,rgba(226, 69, 69, 0.8) 99%`}}>
          1:1
        </div>

        <div className="aspect-[16/9] flex items-center justify-center font-display text-yellow-800" style={{width:`calc(100vw / 21 * 16 * 1)`, background: `linear-gradient(135deg,rgba(255, 227, 175, 1) 10%,rgba(236, 211, 50, 0.8) 90%` }}>
          16:9
        </div>

        <div className="aspect-[4/3] flex items-center justify-center font-display text-green-800" style={{width:`calc(100vw / 21 * 4 * 3)`, background: `linear-gradient(135deg,rgba(182, 255, 175, 1) 1%,rgba(79, 226, 69, 0.8) 99%`}}>
          4:3
        </div>
      </div>

  )
}

export default App
