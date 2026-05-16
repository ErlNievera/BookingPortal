import Card from "./Card"

 function StatusContainer() {

    const carditems = [
    { assetName: "PC-Lab 3 - Station 12",  laboratoryCode: "CL-301", capacityHours: 4, isAssigned: false } ];

    <h1>Hello World</h1>
      {carditems.map((item, index) => (
        <Card 
              key={index}
              assetName={index + ". " + item.assetName}
              laboratoryCode={item.laboratoryCode}
              capacityHours={item.capacityHours}
              isAssigned={item.isAssigned} id={""}        />
      ))}   

return (
        <>
      <article className="booking-engine">
                    <h1>Available assets</h1>
                    <h3 className="asset"> Asset:{""}</h3>
                    <h3 className="labcode"> Lab Code:{""}</h3>
                    <h3 className="isassigned"> Status:{""}</h3>
                    <h3 className="capacityhours"> Max hours:{""}</h3>
                </article>
                <article className="available-asset">
                    <h1>Booking Engine</h1>
                    <label className="asset"> Asset:
                      <input type='text' placeholder='macbook pro 16'></input>
                    </label>
                    <label className="capacityhours"> Capacity hours:
                      <input type='number' placeholder=''></input>
                    </label>
                    <button className="button">
                        Submit
                    </button>
                </article>
        </>
    )
}

export default StatusContainer