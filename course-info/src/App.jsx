const Header = (props) => {
  return (<h1>{props.title}</h1>)
}

const Part = (props) => {
return (
    <p>
        {props.title} {props.numOfExer}
      </p>
  )
}

const Content = props => {
  return (
    <>
      <Part title={props.parts[0].name} numOfExer={props.parts[0].exercises}/>
      <Part title={props.parts[1].name} numOfExer={props.parts[1].exercises}/>
      <Part title={props.parts[2].name} numOfExer={props.parts[2].exercises}/>
    </>
  )
}

const Footer = props => {
  let sum = 0;
  props.parts.forEach(part => sum += part.exercises);
  return (<p>Number of exercises {sum}</p>);
}


const App = () => {
  const course = {
    name: 'Half Stack application development',
    parts: [
      {
        name: 'Fundamentals of React',
        exercises: 10
      },
      {
        name: 'Using props to pass data',
        exercises: 7
      },
      {
        name: 'State of a component',
        exercises: 14
      }
    ]
  }

  return (
    <div>
      <Header title={course.name}/>
      <Content parts={course.parts}/>
      <Footer parts={course.parts}/>
    </div>
  );
}

export default App