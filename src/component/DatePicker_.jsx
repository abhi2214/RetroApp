import React, { useState } from 'react'
import { Button } from 'react-native'
import DatePicker from 'react-native-date-picker'
 const DatePicker_ =({datepickervisibe,onclose,datevalue,setdatevalue})=>{
    // const [date, setDate] = useState(new Date())
    // const [open, setOpen] = useState(false)

  return (
    <>
      <DatePicker
        modal
        open={datepickervisibe}
        date={datevalue}
        mode='date'
        onConfirm={(date) => {
          setdatevalue(date)
          onclose(false)
        }}
        onCancel={() => {
          onclose(false)
        }}
      />
    </>
  )
 }
 export default DatePicker_