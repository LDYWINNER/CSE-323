import { Link } from 'react-router-dom';
import './GraphViewPage.css';
import React, { Component } from 'react'
import Chart from 'react-google-charts'

const CalorieData = [
  ['x', 'Actual Intake', 'Intake Goal'],
  ["5/18", 3400, 2800],
  ["5/19", 3000, 2800],
  ["5/20", 2800, 2800],
  ["5/21", 3000, 2800],
  ["5/22", 2500, 2800],
  ["5/23", 2600, 2800],
  ["5/24", 2800, 2800],
]
const CalorieDataOptions = {
  hAxis: {
    title: 'Date',
  },
  vAxis: {
    title: 'Calorie Intake',
  },
  series: {
    1: { curveType: 'function' },
  },
}
const CarboData = [
    ['x', 'Actual Intake', 'Intake Goal'],
    ["5/18", 2000, 1400],
    ["5/19", 1900, 1400],
    ["5/20", 2300, 1400],
    ["5/21", 1800, 1400],
    ["5/22", 1400, 1400],
    ["5/23", 1600, 1400],
    ["5/24", 1600, 1400],
  ]
  const CarboDataOptions = {
    hAxis: {
      title: 'Date',
    },
    vAxis: {
      title: 'Carbohydrate Intake',
    },
    series: {
      1: { curveType: 'function' },
    },
  }
  const FatData = [
    ['x', 'Actual Intake', 'Intake Goal'],
    ["5/18", 1400, 700],
    ["5/19", 1300, 700],
    ["5/20", 1000, 700],
    ["5/21", 800, 700],
    ["5/22", 1000, 700],
    ["5/23", 700, 700],
    ["5/24", 700, 700],
  ]
  const FatDataOptions = {
    hAxis: {
      title: 'Date',
    },
    vAxis: {
      title: 'Fat Intake',
    },
    series: {
      1: { curveType: 'function' },
    },
  }
  const ProteinData = [
    ['x', 'Actual Intake', 'Intake Goal'],
    ["5/18", 400, 700],
    ["5/19", 450, 700],
    ["5/20", 400, 700],
    ["5/21", 500, 700],
    ["5/22", 700, 700],
    ["5/23", 600, 700],
    ["5/24", 700, 700],
  ]
  const ProteinDataOptions = {
    hAxis: {
      title: 'Date',
    },
    vAxis: {
      title: 'Protein Intake',
    },
    series: {
      1: { curveType: 'function' },
    },
  }
class GraphViewPage extends Component {
  render() {
    return (
        <div>
            <div className="container mt-5">
                <h2>Calorie Intake Management</h2>
                <Chart
                    width={'1000px'}
                    height={'410px'}
                    chartType="LineChart"
                    loader={<div>Loading Chart</div>}
                    data={CalorieData}
                    options={CalorieDataOptions}
                    rootProps={{ 'data-testid': '2' }}
                />
            </div>
            <div className='nutrient__title'>
                <h2>Nutrient Intake Management</h2>
            </div>
            <div className="container mt-5">
                <h4>Carbohydrate Intake Management(kcal)</h4>
                <Chart
                    width={'1000px'}
                    height={'410px'}
                    chartType="LineChart"
                    loader={<div>Loading Chart</div>}
                    data={CarboData}
                    options={CarboDataOptions}
                    rootProps={{ 'data-testid': '2' }}
                />
            </div>
            <div className="container mt-5">
                <h4>Fat Intake Management(kcal)</h4>
                <Chart
                    width={'1000px'}
                    height={'410px'}
                    chartType="LineChart"
                    loader={<div>Loading Chart</div>}
                    data={FatData}
                    options={FatDataOptions}
                    rootProps={{ 'data-testid': '2' }}
                />
            </div>
            <div className="container mt-5">
                <h4>Protein Intake Management(kcal)</h4>
                <Chart
                    width={'1000px'}
                    height={'410px'}
                    chartType="LineChart"
                    loader={<div>Loading Chart</div>}
                    data={ProteinData}
                    options={ProteinDataOptions}
                    rootProps={{ 'data-testid': '2' }}
                />
            </div>

            <div className='graphview__buttons'>
                <Link to="/calendarViewPage" style={{ textDecoration: 'none' }}>
                <button className='graphview__button'>Calendar View</button>
                </Link>
            </div>
        </div>
    )
  }
}

export default GraphViewPage;


