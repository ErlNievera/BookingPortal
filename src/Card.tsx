import type { EquipmentProps } from "./Types/Booking";

function Card(equipmentProps:EquipmentProps) {
    
    return (
            <main>
                <h1>Available Assets</h1>
                <article className="Asset">Asset : {equipmentProps.assetName}
                    <label className="Asset"></label>
                    <h2 className="Lab Code">Lab Code : {equipmentProps.laboratoryCode}</h2>
                    <h3 className="Max Allocation">Max Hours : {equipmentProps.capacityHours}</h3>
                    <h4 className="Status">Status : {equipmentProps.isAssigned}</h4>
                    <h5 className="Data">data-Nievera-0010="{equipmentProps.id}</h5>
                </article>

                
                <h1>Booking Engine</h1>
                <h3 className="Asset">Asset Name: </h3>
                <label className="Asset"></label>
                 <input type='text' placeholder='macbook pro 16'></input>
                <h3 className="Capacity Hours"> Capcity Hours </h3>
                 <input type='text' placeholder='0'></input>
            </main>
    )
}


export default Card