    import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11,
    fontFamily: "Times-Roman",
  },

  box: {
    border: "1 solid black",
    padding: 10,
  },

  center: { textAlign: "center" },
  right: { textAlign: "right" },
  left: { textAlign: "left" },

  row: {
    flexDirection: "row",
    justifyContent: "space-between",
  },

  tableHeader: {
    flexDirection: "row",
    borderBottom: "1 solid black",
    paddingVertical: 5,
    marginTop: 10,
  },

  tableRow: {
    flexDirection: "row",
    paddingVertical: 4,
  },

  srCol: { width: "10%", textAlign: "center" },
  partCol: { width: "70%" },
  amtCol: { width: "20%", textAlign: "right", borderLeft: "1 solid black", paddingLeft: 5 },

  bold: { fontWeight: "bold" },

  notes: {
    marginTop: 20,
    fontSize: 11,
    lineHeight: 1.5,
  },

  footer: {
    marginTop: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    fontWeight: "bold",
  },
});

const MaintenanceBillPDF = ({ bill }) => {
  const particulars = [
    { name: "Common Maintenance Charges", amount: 170 },
    { name: "Service Charges", amount: 55 },
    { name: "Municipal Tax", amount: 225 },
    { name: "Parking Charges", amount: 75 },
    { name: "Water Charges", amount: 200 },
  ];

  const total = particulars.reduce((sum, p) => sum + p.amount, 0);
  const grandTotal = bill.total_due;

  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <View style={styles.box}>

          {/* HEADER */}
          <View style={styles.center}>
            <Text style={styles.bold}>VRINDAVAN BABUBHAI MORWALA SRA CHS LTD</Text>
            <Text>MAJAS WADI, MAJAS ROAD, JOGESHWARI (E), MUMBAI - 60</Text>
            <Text style={{ marginTop: 5 }}>NUM/SRA/HSG (TC) 10976/2005</Text>
          </View>

          {/* MEMBER INFO */}
          <View style={[styles.row, { marginTop: 15 }]}>
            <View style={{ width: "60%" }}>
              <Text><Text style={styles.bold}>Name :</Text> {bill.owner_name}</Text>
              <Text><Text style={styles.bold}>Flat No :</Text> {bill.flat_no}</Text>
              <Text><Text style={styles.bold}>Bill for the Month of :</Text> {bill.month}</Text>
            </View>

            <View style={{ width: "40%" }}>
              <Text style={styles.right}><Text style={styles.bold}>Bill No :</Text> {bill.bill_no}</Text>
              <Text style={styles.right}><Text style={styles.bold}>Bill Date :</Text> {bill.bill_date}</Text>
              <Text style={styles.right}><Text style={styles.bold}>Due Date :</Text> {bill.due_date}</Text>
            </View>
          </View>

          {/* TABLE HEADER */}
          <View style={styles.tableHeader}>
            <Text style={[styles.srCol, styles.bold]}>Sr</Text>
            <Text style={[styles.partCol, styles.bold]}>Particulars</Text>
            <Text style={[styles.amtCol, styles.bold]}>Amount</Text>
          </View>

          {/* TABLE ROWS */}
          {particulars.map((item, index) => (
            <View style={styles.tableRow} key={index}>
              <Text style={styles.srCol}>{index + 1}</Text>
              <Text style={styles.partCol}>{item.name}</Text>
              <Text style={styles.amtCol}>{item.amount.toFixed(2)}</Text>
            </View>
          ))}

          {/* TOTAL */}
          <View style={[styles.tableRow, { marginTop: 5 }]}>
            <Text style={{ width: "80%", textAlign: "right" }}>
              <Text style={styles.bold}>Total</Text>
            </Text>
            <Text style={[styles.amtCol, styles.bold]}>
              {total.toFixed(2)}
            </Text>
          </View>

          {/* GRAND TOTAL */}
          <View style={[styles.tableRow, { marginTop: 5, borderTop: "1 solid black" }]}>
            <Text style={{ width: "80%", textAlign: "right" }}>
              <Text style={styles.bold}>Grand Total</Text>
            </Text>
            <Text style={[styles.amtCol, styles.bold]}>
              {grandTotal}
            </Text>
          </View>

          {/* NOTES */}
          <View style={styles.notes}>
            <Text>1. KINDLY ISSUE CHEQUE IN FAVOUR OF VRINDAVAN BABUBHAI MORWALA SRA CHS LTD.</Text>
            <Text>2. INTEREST @21% P.A WILL BE CHARGED AFTER DUE DATE.</Text>
            <Text>3. CASH PAYMENT WILL NOT BE ACCEPTED.</Text>
          </View>

          {/* FOOTER */}
          <View style={styles.footer}>
            <Text>E. & O. E.</Text>
            <Text>SECRETARY / TREASURER</Text>
          </View>

        </View>
      </Page>
    </Document>
  );
};

export default MaintenanceBillPDF;
