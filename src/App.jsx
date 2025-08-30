import { Analitic,  } from "./components/Analitic"
import { BuySell } from "./components/BuySell"
import { CryptocurrencyPortfolio } from "./components/CryptocurrencyPortfolio"
import { Development } from "./components/Development"
import { Foother } from "./components/Foother"
import { Header } from "./components/Header"
import { Portfolio } from "./components/Portfolio"
import { Side } from "./components/Side"
import { Upgrade } from "./components/Upgrade"
function App() {


  return (
    <>
<Header/>
<div className="ml-20">

<BuySell/>
<Analitic/>
<Portfolio/>
<Development/>
<CryptocurrencyPortfolio/>
<Upgrade/>
<Side/>
<Foother/>
</div>
    </>
  )
}

export default App
