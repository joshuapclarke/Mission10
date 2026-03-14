import { useEffect, useState } from 'react';

// Define the shape of the data based on the assignment requirements
interface Bowler {
  bowlerId: number; // Assuming you have an ID for the React key
  bowlerFirstName: string;
  bowlerMiddleInit: string;
  bowlerLastName: string;
  teamName: string;
  bowlerAddress: string;
  bowlerCity: string;
  bowlerState: string;
  bowlerZip: string;
  bowlerPhoneNumber: string;
}

function BowlerTable() {
  const [bowlers, setBowlers] = useState<Bowler[]>([]);

  useEffect(() => {
    const fetchBowlers = async () => {
      try {
        const response = await fetch('http://localhost:40000/api/bowlers'); 
        const data = await response.json();
        
        // Log the data to the console so we can see exactly what the backend sent!
        console.log("Data from API:", data); 
        
        // We removed the React filter! Just load the data directly into state.
        setBowlers(data);
        
      } catch (error) {
        console.error('Error fetching bowler data:', error);
      }
    };

    fetchBowlers();
  }, []);

  return (
    <div style={{ padding: '20px', display: 'flex', justifyContent: 'center' }}>
      <table border={1} cellPadding={10} style={{ borderCollapse: 'collapse', width: '80%' }}>
        <thead style={{ backgroundColor: '#0055a4', color: 'white' }}>
          <tr>
            <th>Name</th>
            <th>Team Name</th>
            <th>Address</th>
            <th>City</th>
            <th>State</th>
            <th>Zip</th>
            <th>Phone Number</th>
          </tr>
        </thead>
        <tbody>
          {bowlers.map((b) => (
            <tr key={b.bowlerId}>
              {/* Combine First, Middle, and Last name into one column */}
              <td>{`${b.bowlerFirstName} ${b.bowlerMiddleInit ? b.bowlerMiddleInit + '.' : ''} ${b.bowlerLastName}`}</td>
              <td>{b.teamName}</td>
              <td>{b.bowlerAddress}</td>
              <td>{b.bowlerCity}</td>
              <td>{b.bowlerState}</td>
              <td>{b.bowlerZip}</td>
              <td>{b.bowlerPhoneNumber}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BowlerTable;