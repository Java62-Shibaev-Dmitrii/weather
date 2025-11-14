

const Form = ({getWeather}) => {


   const handleClickSubmit = e => {
       e.preventDefault();
       const city = e.currentTarget.city.value.trim();
       getWeather(city);


   }

    return (
        <form onSubmit={handleClickSubmit}>
            <input type={'text'} placeholder={'Enter your city name'} name={'city'}/>
            <button type={'submit'}>Get weather</button>
            {/*<p>Temp: {Math.round(weatherInfo.main?.temp - 273.5)}</p>*/}
        </form>
    );
};

export default Form;