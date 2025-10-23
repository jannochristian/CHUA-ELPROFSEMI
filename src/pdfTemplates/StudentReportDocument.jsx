import { Document, Page, Text, View, StyleSheet } from "@react-pdf/renderer";

const styles = StyleSheet.create({
  page: { padding: 20, fontSize: 12 },
  title: { fontSize: 16, fontWeight: "bold", marginBottom: 10 },
  section: { marginBottom: 10 },
  table: { display: "table", width: "auto", borderStyle: "solid", borderWidth: 1 },
  row: { flexDirection: "row" },
  cell: { flex: 1, borderWidth: 1, padding: 4 },
});

export default function ReportPDF({ subject, analysis, grades }) {
  return (
    <Document>
      <Page size="A4" style={styles.page}>
        <Text style={styles.title}>AI Analysis Report - {subject}</Text>

        <View style={styles.section}>
          <Text>{analysis.analysis}</Text>
        </View>

        <View style={styles.section}>
          <Text>Passed Students: {analysis.passedStudents.join(", ")}</Text>
          <Text>Failed Students: {analysis.failedStudents.join(", ")}</Text>
        </View>

        <View style={styles.section}>
          <Text style={{ fontWeight: "bold" }}>Student Grades</Text>
          <View style={styles.table}>
            <View style={styles.row}>
              <Text style={styles.cell}>Name</Text>
              <Text style={styles.cell}>Prelim</Text>
              <Text style={styles.cell}>Midterm</Text>
              <Text style={styles.cell}>Final</Text>
            </View>
            {grades.map((g, i) => (
              <View key={i} style={styles.row}>
                <Text style={styles.cell}>{g.name}</Text>
                <Text style={styles.cell}>{g.prelim}</Text>
                <Text style={styles.cell}>{g.midterm}</Text>
                <Text style={styles.cell}>{g.final}</Text>
              </View>
            ))}
          </View>
        </View>
      </Page>
    </Document>
  );
}
