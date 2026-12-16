'use strict';
// 전역 공통 함수 등

window.onload = function () {
    console.log('현재 경로:', window.location.pathname);

    // ag-grid 사용 테스트
    // agGrid.enableDevValidations();
    myGrid();
}


function myGrid() {
    //define some sample data
    const tabledata = [
        {id:1, name:"Oli Bob", age:"12", col:"red", dob:""},
        {id:2, name:"Mary May", age:"1", col:"blue", dob:"14/05/1982"},
        {id:3, name:"Christine Lobowski", age:"42", col:"green", dob:"22/05/1982"},
        {id:4, name:"Brendon Philips", age:"125", col:"orange", dob:"01/08/1980"},
        {id:5, name:"Margret Marmajuke", age:"16", col:"yellow", dob:"31/01/1999"},
    ];
    //create Tabulator on DOM element with id "example-table"
    let table = new Tabulator("#myGrid", {
        // height:205, // set height of table (in CSS or here), this enables the Virtual DOM and improves render speed dramatically (can be any valid css height value)
        data:tabledata, //assign data to table
        layout:"fitColumns", //fit columns to width of table (optional)

        pagination:"local", // server 일 수 있음.
        paginationSize:10,
        paginationSizeSelector:[10, 15, 20, 50],
        movableColumns:true,
        paginationCounter:"rows",

        columns:[ //Define Table Columns
            {title:"Name", field:"name", width:150},
            {title:"Age", field:"age", hozAlign:"left", formatter:"progress"},
            {title:"Favourite Color", field:"col"},
            {title:"Date Of Birth", field:"dob", sorter:"date", hozAlign:"center"},
        ],
    });
    //trigger an alert message when the row is clicked
    // table.on("rowClick", function(e, row){ 
    //     alert("Row " + row.getData().id + " Clicked!!!!");
    // });

    new Tabulator("#grid1", {
        data:tabledata, //assign data to table
        layout:"fitColumns", //fit columns to width of table (optional)

        pagination:"local", // 공통코드는 local 로 해도 될 듯.
        paginationSize:5,
        paginationSizeSelector:[5, 10, 20],
        movableColumns:true,
        paginationCounter:"rows",

        columns:[ //Define Table Columns
            {title:"Name", field:"name", width:150},
            {title:"Age", field:"age", hozAlign:"left", formatter:"progress"},
            {title:"Favourite Color", field:"col"},
            {title:"Date Of Birth", field:"dob", sorter:"date", hozAlign:"center"},
        ],
    });


}



// function createGridTest(tagId, rowData, colDefs) {
//     console.log("전역 재사용 그리드 함수 실행");

//     let table = new Tabulator(tagId, {
//         height: 205, // set height of table (in CSS or here), this enables the Virtual DOM and improves render speed dramatically (can be any valid css height value)
//         data: rowData, //assign data to table
//         layout: "fitColumns", //fit columns to width of table (optional)
//         columns: colDefs, //Define Table Columns
//     });

// }