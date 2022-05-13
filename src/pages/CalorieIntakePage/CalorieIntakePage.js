import React, { useState } from "react";

import { withStyles, makeStyles } from "@material-ui/core/styles";
import Table from "@material-ui/core/Table";
import TableBody from "@material-ui/core/TableBody";
import TableCell from "@material-ui/core/TableCell";
import TableContainer from "@material-ui/core/TableContainer";
import TableHead from "@material-ui/core/TableHead";
import TableRow from "@material-ui/core/TableRow";
import Paper from "@material-ui/core/Paper";
import "./CalorieIntakePage.css";
import FoodIntakeItem from "../../components/FoodIntakeItem/FoodIntakeItem";
import { Link } from "react-router-dom";

const StyledTableCell = withStyles((theme) => ({
  head: {
    backgroundColor: "var(--primary)",
    color: theme.palette.common.white,
  },
  body: {
    fontSize: 14,
  },
}))(TableCell);

const StyledTableRow = withStyles((theme) => ({
  root: {
    "&:nth-of-type(odd)": {
      backgroundColor: theme.palette.action.hover,
    },
  },
}))(TableRow);

function createData(name, calories, fat, carbs, protein, amount) {
  return { name, calories, fat, carbs, protein, amount };
}

const rows = [
  createData("Frozen yoghurt", 159, 6.0, 24, 4.0, 1),
  createData("Ice cream sandwich", 237, 9.0, 37, 4.3, 2),
  createData("Eclair", 262, 16.0, 24, 6.0, 3),
  createData("Cupcake", 305, 3.7, 67, 4.3, 4),
  createData("Gingerbread", 356, 16.0, 49, 3.9, 4),
];

const useStyles = makeStyles({
  table: {
    minWidth: 480,
  },
});

const CalorieIntakePage = () => {
  const classes = useStyles();
  const [foodDate, setFoodDate] = useState([
    { name: "Ramen", amount: 0, calorie: 0, fat: 0, carbs: 0, protein: 0 },
    { name: "apple", amount: 0, calorie: 0, fat: 0, carbs: 0, protein: 0 },
  ]);
  return (
    <>
      <div className="calorieIntake__head__container">
        <div className="calorieIntake__head">
          <div className="calorieIntake__head__top-left">Aprill 18 2022</div>
          <div className="calorieIntake__head__title">
            {" "}
            Calorie Calculation{" "}
          </div>
          <div className="calorieIntake__head__date "> Aprill 18 2022 </div>
        </div>
      </div>

      <div className="calorieIntake">
        <div className="calorieIntake__body">
          {/* <TableContainer component={Paper}>
            <Table className={classes.table} aria-label="customized table">
              <TableHead>
                <TableRow>
                  <StyledTableCell>Dessert (100g serving)</StyledTableCell>
                  <StyledTableCell align="right">Calories</StyledTableCell>
                  <StyledTableCell align="right">Fat&nbsp;(g)</StyledTableCell>
                  <StyledTableCell align="right">
                    Carbs&nbsp;(g)
                  </StyledTableCell>
                  <StyledTableCell align="right">
                    Protein&nbsp;(g)
                  </StyledTableCell>
                  <StyledTableCell align="right">amount</StyledTableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {rows.map((row) => (
                  <StyledTableRow key={row.name}>
                    <StyledTableCell component="th" scope="row">
                      {row.name}
                    </StyledTableCell>
                    <StyledTableCell align="right">
                      {row.calories}
                    </StyledTableCell>
                    <StyledTableCell align="right">{row.fat}</StyledTableCell>
                    <StyledTableCell align="right">{row.carbs}</StyledTableCell>
                    <StyledTableCell align="right">
                      {row.protein}
                    </StyledTableCell>
                    <StyledTableCell align="right">
                      {row.amount}
                    </StyledTableCell>
                  </StyledTableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer> */}
          <FoodIntakeItem></FoodIntakeItem>

          <Link to="/calorieIntakeResultPage">
            <div className="calorieIntake__body__button">Next</div>
          </Link>
        </div>
      </div>
    </>
  );
};

export default CalorieIntakePage;
