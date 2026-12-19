"""条件推理问题。"""
from ragas.testset.synthesizers.single_hop.specific import SingleHopSpecificQuerySynthesizer

from .base import EvaluationTypeDefinition


EVALUATION_TYPE = EvaluationTypeDefinition(
    name="conditional_reasoning",
    label="条件推理问题",
    implemented=True,
    default_weight=0.1,
    synthesizer_factory=lambda llm: SingleHopSpecificQuerySynthesizer(
        name="conditional_reasoning",
        llm=llm,
        llm_context=(
            "Generate a question that requires applying a stated rule, prerequisite, or if-then "
            "condition to reach a conclusion. Keep every premise answerable from the context."
        ),
    ),
)
