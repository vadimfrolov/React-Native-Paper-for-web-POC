import * as React from 'react';
import { SafeAreaView, View, StyleSheet } from 'react-native';
import { Provider as PaperProvider, Button, Text } from 'react-native-paper';
import MaterialCommunityIcons from 'react-native-vector-icons/MaterialCommunityIcons';
import { DatePickerModal } from 'react-native-paper-dates';

export default function App() {
  const [date, setDate] = React.useState(undefined);
  const [open, setOpen] = React.useState(false);

  // Custom icon mapping for React Native Paper
  const paperTheme = {
    // ...other theme options
    // Provide custom icon mapping
    icons: {
      MaterialCommunityIcons: (props) => <MaterialCommunityIcons {...props} />,
    },
  };

  return (
    <PaperProvider settings={paperTheme}>
      <SafeAreaView style={styles.container}>
        <Text variant="titleLarge" style={styles.title}>React Native Paper Date Picker (Web)</Text>
        <Button mode="contained" onPress={() => setOpen(true)}>
          {date ? `Selected: ${date.toLocaleDateString()}` : 'Pick a date'}
        </Button>
        <DatePickerModal
          locale="en"
          mode="single"
          visible={open}
          onDismiss={() => setOpen(false)}
          date={date}
          onConfirm={(params) => {
            setOpen(false);
            setDate(params.date);
          }}
        />
      </SafeAreaView>
    </PaperProvider>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#f6f6f6',
    minHeight: '100vh',
  },
  title: {
    marginBottom: 24,
  },
});
