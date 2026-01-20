
    
        function calcular(){
            var not1 = document.getElementById('inot1')
            var not2 = document.getElementById('inot2')
            var tra = document.getElementById('itra')

            var n1 = Number(not1.value) 
            var n2 = Number(not2.value)
            var tr = Number(tra.value)

            var media = Math.round((n1*0.35) + (n2*0.35) + (tr*0.3))
            
            

            var res = document.getElementById('resultado')
            var ver = document.getElementById('ve')
            var tab = document.getElementById('ta')
           

            if(media<9.5){
            res.innerHTML = `Media: ${media} valores`
            ver.innerHTML = `<span style='background:red; padding:5px;'> Aluno excluido</span>`
            tab.innerHTML = `
             <table style='border-collapse:collapse;'>
               <tr>
                    <td style='border:1px solid black; padding:10px;'>Teste 1</td>
                    <td style='border:1px solid black; padding:10px;'>${n1}</td>
                    <td style='border:1px solid black; padding:10px;'>35%</td>
               </tr>
               <tr>
                   <td style='border:1px solid black; padding:10px;'>Teste 2</td>
                   <td style='border:1px solid black; padding:10px;'>${n2}</td>
                   <td style='border:1px solid black; padding:10px;'>35%</td>
               </tr>
               <tr>
                  <td style='border:1px solid black; padding:10px;'>Trabalho</td>
                  <td style='border:1px solid black; padding:10px;'>${tr}</td>
                  <td style='border:1px solid black; padding:10px;'>30%</td>
                </tr>
             </table>`
            }

            else if(media>=9.5 && media<13.5){
                res.innerHTML = `Media: ${media} valores`
                ver.innerHTML = `<span style='background:orange; padding:5px; '>Aluno admitido</span>`
                tab.innerHTML = `
             <table style='border-collapse:collapse;'>
               <tr>
                    <td style='border:1px solid black; padding:10px;'>Teste 1</td>
                    <td style='border:1px solid black; padding:10px;'>${n1}</td>
                    <td style='border:1px solid black; padding:10px;'>35%</td>
               </tr>
               <tr>
                   <td style='border:1px solid black; padding:10px;'>Teste 2</td>
                   <td style='border:1px solid black; padding:10px;'>${n2}</td>
                   <td style='border:1px solid black; padding:10px;'>35%</td>
               </tr>
               <tr>
                  <td style='border:1px solid black; padding:10px;'>Trabalho</td>
                  <td style='border:1px solid black; padding:10px;'>${tr}</td>
                  <td style='border:1px solid black; padding:10px;'>30%</td>
                </tr>
             </table>`

            }

            else{
                res.innerHTML = `Media: ${media} valores`
                ver.innerHTML = `<span style='background:lightgreen; padding:5px;'>Aluno dispensado</span>`
                tab.innerHTML = `
             <table style='border-collapse:collapse;'>
               <tr>
                    <td style='border:1px solid black; padding:10px;'>Teste 1</td>
                    <td style='border:1px solid black; padding:10px;'>${n1}</td>
                    <td style='border:1px solid black; padding:10px;'>35%</td>
               </tr>
               <tr>
                   <td style='border:1px solid black; padding:10px;'>Teste 2</td>
                   <td style='border:1px solid black; padding:10px;'>${n2}</td>
                   <td style='border:1px solid black; padding:10px;'>35%</td>
               </tr>
               <tr>
                  <td style='border:1px solid black; padding:10px;'>Trabalho</td>
                  <td style='border:1px solid black; padding:10px;'>${tr}</td>
                  <td style='border:1px solid black; padding:10px;'>30%</td>
                </tr>
             </table>`
            }

        }
    