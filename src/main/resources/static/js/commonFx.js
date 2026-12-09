'use strict';
// 전역 공통 함수 등

window.onload = function () {
    console.log('현재 경로:', window.location.pathname);

    // ag-grid 사용 테스트
    agGrid.enableDevValidations();
    myGrid();
}


function myGrid() {
    const gridOptions = {
        // Row Data: The data to be displayed.
        rowData: [
            { userId: "test1", userNm: "test1", useYn: "Y", roleNm: "관리자", tel: "010-1234-5678", email: "test1@example.com", frgnYn: "N" },
            { userId: "test1", userNm: "test1", useYn: "Y", roleNm: "관리자", tel: "010-1234-5678", email: "test1@example.com", frgnYn: "N" },
            { userId: "test1", userNm: "test1", useYn: "Y", roleNm: "관리자", tel: "010-1234-5678", email: "test1@example.com", frgnYn: "N" },
            { userId: "test1", userNm: "test1", useYn: "Y", roleNm: "관리자", tel: "010-1234-5678", email: "test1@example.com", frgnYn: "N" },
            { userId: "test1", userNm: "test1", useYn: "Y", roleNm: "관리자", tel: "010-1234-5678", email: "test1@example.com", frgnYn: "N" },
            { userId: "test1", userNm: "test1", useYn: "Y", roleNm: "관리자", tel: "010-1234-5678", email: "test1@example.com", frgnYn: "N" },
            { userId: "test1", userNm: "test1", useYn: "Y", roleNm: "관리자", tel: "010-1234-5678", email: "test1@example.com", frgnYn: "N" },
        ],
        // Column Definitions: Defines the columns to be displayed.
        columnDefs: [
            { field: "userId", headerName: "ID" },
            { field: "userNm", headerName: "사용자명" },
            { field: "useYn", headerName: "재직여부" },
            { field: "roleNm", headerName: "역할명" },
            { field: "tel", headerName: "연락처" },
            { field: "email", headerName: "이메일" },
            { field: "frgnYn", headerName: "외국인여부" }
        ],
        defaultColDef: {
            flex: 1,
        },

        // 클라이언트 페이징
        pagination: true,
        paginationPageSize: 5,
        paginationPageSizeSelector: [3, 5, 10],
    };

    const myGridElement = document.querySelector('#myGrid');
    agGrid.createGrid(myGridElement, gridOptions);
}
