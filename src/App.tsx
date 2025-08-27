import { useState } from 'react'
import './App.scss'

interface CardTypes {
    name: string;
    cardNumber: string;
    expMonth: string;
    expYear: string;
    cvc: string;
}

function App() {
    const [errMsg, setErrMsg] = useState<string | null>(null)
    const [isSubmitted, setIsSubmitted] = useState(false);
    const [cardInfos, setCardInfos] = useState<CardTypes>({
        name: "",
        cardNumber: "",
        expMonth: "",
        expYear: "",
        cvc: ""
    })

    const formatCardNumber = (value: string) => {
        const numbersOnly = value.replace(/\D/g, "");
        const numberGroups = numbersOnly.match(/.{1,4}/g);
        return numberGroups ? numberGroups.join(" ") : "";
    }

    const handleCardInfos = (e: React.ChangeEvent<HTMLInputElement>) => {
        const { name, value } = e.target;

        if (name === "cardNumber") {
            setCardInfos(prev => ({
                ...prev,
                cardNumber: formatCardNumber(value)
            }));
        } else if (name !== "name") {
            if (/[^0-9]/.test(value)) return;
            setCardInfos(prev => ({
                ...prev,
                [name]: value
            }));
        } else {
            setCardInfos(prev => ({
                ...prev,
                [name]: value
            }));
        }
    };

    const handleSubmit = (e: any) => {
        e.preventDefault()

        if (!(cardInfos.expMonth && cardInfos.expYear && cardInfos.cvc && cardInfos.name && cardInfos.cardNumber)) {
            setErrMsg("Can't be blank")
            return;
        }

        setIsSubmitted(true);
    }

    return (
        <div className='body'>
            <div className="left"></div>
            <div className="right">
                <div className='right-body'>
                    {
                        isSubmitted ? (
                                <div className="thanks-msg">
                                    <img src="/images/icon-complete.svg" alt="completed icon" />
                                    <h1>THANK YOU!</h1>
                                    <p>We've added your card details</p>
                                    <button type='button' aria-label='continue'>Contiue</button>
                                </div>
                        ) : (
                            
                                <form action="" onSubmit={handleSubmit}>
                                    <div className="input-box">
                                        <label>CARDHOLDER NAME</label>
                                        <input
                                            type="text"
                                            name='name'
                                            value={cardInfos.name}
                                            placeholder='e.g. Jane Appleseed'
                                            onChange={handleCardInfos}
                                            className={errMsg && !cardInfos.name ? "err-border" : ""}
                                        />
                                        {errMsg && !cardInfos.name && <span className='err'>{errMsg}</span>}
                                    </div>
                                    <div className="input-box">
                                        <label>CARD NUMBER</label>
                                        <input
                                            type="text"
                                            name='cardNumber'
                                            value={cardInfos.cardNumber}
                                            placeholder='e.g. 1234 5678 9123 0000'
                                            maxLength={19}
                                            onChange={handleCardInfos}
                                            className={errMsg && !cardInfos.cardNumber ? "err-border" : ""}
                                        />
                                        {(errMsg && cardInfos.cardNumber.length < 19) && (
                                            <span className='err'>Can't be blank or incomplete</span>
                                        )}
                                    </div>
                                    <div className='other-infos'>
                                        <div className='exp-body'>
                                            <label htmlFor="exp-month">Exp. Date (MM/YY)</label>
                                            <div className='exp-date'>
                                                <input
                                                    type="text"
                                                    id='exp-month'
                                                    name='expMonth'
                                                    value={cardInfos.expMonth}
                                                    placeholder='MM'
                                                    maxLength={2}
                                                    onChange={handleCardInfos}
                                                    className={errMsg && !cardInfos.expMonth ? "err-border" : ""}
                                                />
                                                <input
                                                    type="text"
                                                    id='exp-year'
                                                    name='expYear'
                                                    value={cardInfos.expYear}
                                                    placeholder='YY'
                                                    maxLength={2}
                                                    onChange={handleCardInfos}
                                                    className={errMsg && !cardInfos.expYear ? "err-border" : ""}
                                                />
                                            </div>
                                            {(errMsg && !(cardInfos.expMonth && cardInfos.expYear)) &&
                                                <span className='err'>{errMsg}</span>}
                                        </div>

                                        <div className="cvc">
                                            <label htmlFor="cvc">CVC</label>
                                            <input
                                                type="text"
                                                id='cvc'
                                                name='cvc'
                                                value={cardInfos.cvc}
                                                placeholder='e.g. 123'
                                                maxLength={3}
                                                onChange={handleCardInfos}
                                                className={errMsg && !cardInfos.cvc ? "err-border" : ""}
                                            />
                                            {errMsg && !cardInfos.cvc && <span className='err'>{errMsg}</span>}
                                        </div>
                                    </div>

                                    <button type='submit'>Confirm</button>
                                </form>
                            
                        )
                    }
                </div>
            </div>
            <div className='card-front'>
                <img src="/images/bg-card-front.png" alt="Front card image" />
                <div className="content">
                    <img src="/images/card-logo.svg" alt="card logo" />
                    <div className='card-bottom'>
                        <div className='card-number'>
                            {cardInfos.cardNumber ? cardInfos.cardNumber : "0000 0000 0000 0000"}
                        </div>
                        <div className='card-detail'>
                            <div className='name'>
                                {cardInfos.name ? cardInfos.name.toUpperCase() : "JANE APPLESEED"}
                            </div>
                            <div>
                                {cardInfos.expMonth
                                    ? cardInfos.expMonth.padStart(2, "0")
                                    : "00"}/{cardInfos.expYear ? cardInfos.expYear.padStart(2, "0") : "00"}
                            </div>
                        </div>
                    </div>
                </div>
            </div>
            <div className='card-back'>
                <img src="/images/bg-card-back.png" alt="Back card image" />
                <div className="content">
                    <div className="cvc">
                        {cardInfos.cvc ? cardInfos.cvc : "000"}
                    </div>
                </div>
            </div>
        </div>
    )
}

export default App
