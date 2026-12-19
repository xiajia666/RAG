"""条件约束型问题。"""
from ragas.testset.synthesizers.single_hop.specific import SingleHopSpecificQuerySynthesizer

from .base import EvaluationTypeDefinition


EVALUATION_TYPE = EvaluationTypeDefinition(
    name="conditional_constraint",
    label="条件约束型",
    implemented=True,
    default_weight=0.1,
    synthesizer_factory=lambda llm: SingleHopSpecificQuerySynthesizer(
        name="conditional_constraint",
        llm=llm,
        llm_context=(
            "Generate a question that explicitly imposes one or more conditions or limits. "
            "The answer must determine what applies under those constraints using only the context."
        ),
    ),
)
