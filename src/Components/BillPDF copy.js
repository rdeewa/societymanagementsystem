import React from "react";
import {
  Document,
  Page,
  Text,
  View,
  StyleSheet,
} from "@react-pdf/renderer";
import { Font } from "@react-pdf/renderer";
import NotoSans from "./fonts/NotoSans-VariableFont_wdth,wght.ttf";

Font.register({
  family: "NotoSans",
  src: NotoSans,
});

const styles = StyleSheet.create({
  page: {
    padding: 30,
    fontSize: 11,
    fontFamily: "NotoSans",
    backgroundColor: "#ffffff",
  },

  container: {
    border: "1 solid #333",
    padding: 20,
  },

  header: {
    textAlign: "center",
    marginBottom: 20,
  },

  societyName: {
    fontSize: 16,
    fontWeight: "bold",
  },

  societyAddress: {
    fontSize: 11,
    marginTop: 4,
  },

  regNo: {
    fontSize: 10,
    marginTop: 3,
    color: "grey",
  },

  infoContainer: {
    flexDirection: "row",
    justifyContent: "space-between",
    marginBottom: 20,
    paddingBottom: 10,
    borderBottom: "1 solid #ccc",
  },

  infoLeft: {
    width: "55%",
  },

  infoRight: {
    width: "40%",
    textAlign: "right",
  },

  label: {
    fontWeight: "bold",
  },

  tableHeader: {
    flexDirection: "row",
    backgroundColor: "#f2f2f2",
    paddingVertical: 6,
    borderTop: "1 solid #333",
    borderBottom: "1 solid #333",
  },

  tableRow: {
    flexDirection: "row",
    paddingVertical: 6,
    borderBottom: "1 solid #eee",
  },

  colSr: {
    width: "10%",
    textAlign: "center",
  },

  colPart: {
    width: "65%",
    paddingLeft: 5,
  },

  colAmt: {
    width: "25%",
    textAlign: "right",
    paddingRight: 5,
  },

  totalBox: {
    marginTop: 15,
    padding: 10,
    backgroundColor: "#f9f9f9",
    border: "1 solid #333",
    flexDirection: "row",
    justifyContent: "space-between",
  },

  totalText: {
    fontSize: 13,
    fontWeight: "bold",
  },

  totalAmount: {
    fontSize: 14,
    fontWeight: "bold",
  },

  statusContainer: {
    marginTop: 15,
    alignItems: "flex-end",
  },

  statusBadge: {
    paddingVertical: 4,
    paddingHorizontal: 10,
    fontSize: 10,
    color: "#fff",
  },

  paid: {
    backgroundColor: "green",
  },

  unpaid: {
    backgroundColor: "red",
  },

  footer: {
    marginTop: 50,
    flexDirection: "row",
    justifyContent: "space-between",
    fontSize: 10,
  },
});



const formatDate = (date) => {
    if (!date) return "-";
    return new Date(date).toLocaleDateString("en-GB", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

const BillPDF = ({ bill, owner }) => {
  return (
    <Document>
  <Page size="A4" style={styles.page}>
    <View style={styles.container}>

      {/* ===== HEADER SECTION ===== */}
      <View style={styles.header}>
        <Text style={styles.societyName}>
          VRINDAVAN BABUBHAI MORWALA SRA CHS LTD
        </Text>
        <Text style={styles.societyAddress}>
          Majas Wadi, Majas Road, Jogeshwari (E), Mumbai - 60
        </Text>
        <Text style={styles.regNo}>
          Reg No: NUM/SRA/HSG (TC) 10976/2005
        </Text>
      </View>

      {/* ===== BILL INFO SECTION ===== */}
      <View style={styles.infoContainer}>
        <View style={styles.infoLeft}>
          <Text><Text style={styles.label}>Member Name:</Text> {owner?.name}</Text>
          <Text><Text style={styles.label}>Flat No:</Text> {owner?.flat_no}</Text>
          <Text><Text style={styles.label}>Bill Month:</Text> {bill.month}</Text>
        </View>

        <View style={styles.infoRight}>
          <Text><Text style={styles.label}>Bill No:</Text> {bill.bill_no}</Text>
          <Text><Text style={styles.label}>Bill Date:</Text> {formatDate(bill.bill_date)}</Text>
          <Text><Text style={styles.label}>Due Date:</Text> {formatDate(bill.due_date)}</Text>
        </View>
      </View>

      {/* ===== TABLE HEADER ===== */}
      <View style={styles.tableHeader}>
        <Text style={styles.colSr}>Sr</Text>
        <Text style={styles.colPart}>Particulars</Text>
        <Text style={styles.colAmt}>Amount (₹)</Text>
      </View>

      {/* ===== MAIN BILL ROW ===== */}
      <View style={styles.tableRow}>
        <Text style={styles.colSr}>1</Text>
        <Text style={styles.colPart}>{bill.bill_title}</Text>
        <Text style={styles.colAmt}>{bill.amount}</Text>
      </View>

      {/* ===== PREVIOUS DUES ===== */}
      {bill.total_due !== bill.amount && (
        <View style={styles.tableRow}>
          <Text style={styles.colSr}>2</Text>
          <Text style={styles.colPart}>Previous Unpaid Balance</Text>
          <Text style={styles.colAmt}>
            {bill.total_due - bill.amount}
          </Text>
        </View>
      )}

      {/* ===== GRAND TOTAL BOX ===== */}
      <View style={styles.totalBox}>
        <Text style={styles.totalText}>Grand Total</Text>
        <Text style={styles.totalAmount}>₹ {bill.total_due}</Text>
      </View>

      {/* ===== STATUS BADGE ===== */}
      <View style={styles.statusContainer}>
        <Text style={[
          styles.statusBadge,
          bill.status === "Paid" ? styles.paid : styles.unpaid
        ]}>
          {bill.status}
        </Text>
      </View>

      {/* ===== FOOTER ===== */}
      <View style={styles.footer}>
        <Text>E. & O. E.</Text>
        <Text>Authorized Signatory</Text>
      </View>

    </View>
  </Page>
</Document>

  );
};

export default BillPDF;
