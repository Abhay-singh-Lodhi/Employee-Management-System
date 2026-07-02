ThisBuild / scalaVersion := "2.13.18"

lazy val root = (project in file("."))
  .enablePlugins(PlayJava, PlayEbean)
  .settings(
    name := "Employee_Management_App",
    libraryDependencies ++= Seq(
      guice,
      javaJdbc,
      evolutions,
      filters,
      "mysql" % "mysql-connector-java" % "8.0.33",
      "org.mindrot" % "jbcrypt" % "0.4",
      "org.projectlombok" % "lombok" % "1.18.38",
      "io.github.cdimascio" % "dotenv-java" % "3.2.0"
    )
  )
