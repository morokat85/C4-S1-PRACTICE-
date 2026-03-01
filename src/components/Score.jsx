

function Score({courseName, courseResults}) {
  const score = courseResults.map(item => item.score);
  const average = score.reduce((sum, value) => sum + value, 0) / score.length;
  const min = Math.min(...score);
  const max = Math.max(...score);
    return (
         <div class="scores">
          <h1>{courseName}</h1>
          <table>
            <thead>
              <tr>
                <th>First name</th>
                <th>Last name</th>
                <th>Score</th>
              </tr>
            </thead>
          <tbody>
            {courseResults.map((data,i)=>(
              <tr key={i}>
                <td>{data.firstName}</td>
                <td>{data.lastName}</td>
                <td className={data.score<50?"warning":""}>{data.score}</td>
              </tr>
            ))
            }
            </tbody>
        </table>
        <div class="statistic">
          <div>
            <span>AVERAGE</span>
            <p>{average.toFixed(2)}</p>
          </div>
          <div>
            <span>Min</span>
            <p>{min}</p>
          </div>
          <div>
            <span>Max</span>
            <p>{max}</p>
          </div>

        </div>
        </div>
    )
} export default Score;