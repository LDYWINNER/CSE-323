import { Link } from 'react-router-dom';
import './GraphViewPage.css';
import LineChart from "../../components/GraphViewItem/LineChart";
import Label from "../../components/GraphViewItem/AxisLabel";
import ChartTitle from "../../components/GraphViewItem/ChartTitle";

const calorie_data = [
  { label: "S", x: 0, y: 3400 },
  { label: "M", x: 1, y: 3000 },
  { label: "T", x: 2, y: 2800 },
  { label: "W", x: 3, y: 3000 },
  { label: "TH", x: 4, y: 2500 },
  { label: "F", x: 5, y: 2600 },
  { label: "S", x: 6, y: 2500 }
];

const nutrient_data = [
    { label: "S", x: 0, y: 300 },
    { label: "M", x: 1, y: 300 },
    { label: "T", x: 2, y: 200 },
    { label: "W", x: 3, y: 300 },
    { label: "TH", x: 4, y: 500 },
    { label: "F", x: 5, y: 600 },
    { label: "S", x: 6, y: 500 }
  ];

const styles = {
  chartComponentsContainer: {
    display: 'grid', gridTemplateColumns: 'max-content 700px', alignItems: 'center'
  },
  chartWrapper: { maxWidth: 700, alignSelf: 'flex-start' }
}

const GraphViewPage = () => {
	return (
        <div>
            <div style={styles.chartComponentsContainer}>
                <div/>
                <ChartTitle text="Calorie Intake per Day of the Week"/>
                <Label text="Calorie Intake" rotate/>
                <div style={styles.chartWrapper}>
                    <LineChart
                        width={500 }
                        height={300}
                        data={calorie_data}
                        horizontalGuides={1}
                        precision={2}
                        verticalGuides={1}
                    />
                </div>
                <div/>
            <Label text="Days of the Week"/>
            </div>

            <div style={styles.chartComponentsContainer}>
                <div/>
                <ChartTitle text="Nutrient Intake per Day of the Week"/>
                <Label text="Nutrient Intake" rotate/>
                <div style={styles.chartWrapper}>
                    <LineChart
                        width={500 }
                        height={300}
                        data={nutrient_data}
                        horizontalGuides={1}
                        precision={2}
                        verticalGuides={1}
                    />
                </div>
                <div/>
            <Label text="Days of the Week"/>
            </div>

            <div className='graphview__buttons'>
            <Link to="/calendarViewPage">
                <button className='graphview__button'>Calendar View</button>
            </Link>
            </div>
        </div>
	);
};

export default GraphViewPage;
