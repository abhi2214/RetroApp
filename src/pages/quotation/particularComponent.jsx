import { StyleSheet, Text, View } from "react-native"


const QuotationComponent = ({ quotationNo, inR, date, addreSS }) => {
    return (
        <View>
            
                <View style={QuotationStyle.quotationBox}>
                    <View style={QuotationStyle.QuotionLineFirstt}>
                        <Text style={QuotationStyle.quotationNoColor}>Quotation No . <Text style={QuotationStyle.quotationText}>{quotationNo}</Text></Text>
                        <Text style={QuotationStyle.inrColor}> INR <Text style={QuotationStyle.inrNumber}>{inR}</Text></Text>
                    </View>
                    <View style={QuotationStyle.QuotionLineFirstt}>
                        <Text>{date}</Text>
                        <Text>{addreSS}</Text>
                    </View>
                </View>
                <View style={QuotationStyle.lineBorder} /> 
        </View>
    )
}


const QuotationStyle = StyleSheet.create({
    quotationBox: {
        paddingTop: 20,
        paddingRight: 20,
        paddingBottom: 20,
        paddingLeft: 20

    },
    QuotionLineFirstt: {
        flexDirection: 'row',
        justifyContent: 'space-between'
    },
    quotationNoColor: {
        color: '#393939',
        fontSize: 16,
        fontWeight: '400'
    },
    quotationText: {
        color: '#173144'
    },
    inrNumber: {
        color: '#FF453A'
    },
    inrColor: {
        color: 'rgba(57, 57, 57, 0.80)',
        fontSize: 16,
        fontWeight: '400'

    },
    dateColor: {
        color: '#888888',
        fontSize: 14,
        fontWeight: '400'
    },
    addressColor: {
        color: '#888888',
        fontSize: 13,
        fontWeight: '400'
    },
    lineBorder: {
        borderWidth: 0.5,
        borderBottomColor: '#D9D9D9',
        height: 1
    }
}

)
export default QuotationComponent