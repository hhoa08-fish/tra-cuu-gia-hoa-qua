function xemGia() {
            let ten = document.getElementById("ten_hoa_qua").value;
            let gia = "";

            switch (ten.toLowerCase().trim()) {
                case "ổi":
                    gia = "20000 VNĐ/kg";
                    break;

                case "dưa hấu":
                    gia = "20000 VNĐ/kg";
                    break;

                case "táo":
                    gia = "30000 VNĐ/kg";
                    break;

                case "cam":
                    gia = "40000 VNĐ/kg";
                    break;

                case "chôm chôm":
                    gia = "40000 VNĐ/kg";
                    break;

                case "măng cụt":
                    gia = "50000 VNĐ/kg";
                    break;

                default:
                    gia = "Tìm không thấy";
            }

            document.getElementById("ketqua").innerHTML = gia;
        }